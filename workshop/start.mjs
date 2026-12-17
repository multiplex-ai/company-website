import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { dirname, extname, join, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";
import {
  CONTENT_TYPES,
  DEFAULT_CONTENT_TYPE,
  DEFAULT_FALLBACK_PAGE,
  DEFAULT_PORT,
  LOOPBACK_HOST,
  PORT_SEARCH_RANGE,
  STATIC_WEB_APP_CONFIG_FILE,
  UPSTREAM_REPOSITORY,
} from "./constants.mjs";

const siteRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");

/**
 * Lists the file extensions in a Static Web Apps exclude pattern.
 * Output shape: "/*.{css,svg}" → [".css", ".svg"]
 */
function extensionsInPattern(pattern) {
  const bracedExtensions = pattern.match(/\*\.\{([^}]+)\}$/);
  if (bracedExtensions) return bracedExtensions[1].split(",").map((extension) => "." + extension.trim().toLowerCase());
  const singleExtension = pattern.match(/\*(\.\w+)$/);
  return singleExtension ? [singleExtension[1].toLowerCase()] : [];
}

/** Reads the fallback route, excluded asset extensions, headers and content types from the site's Static Web Apps config, so local serving matches production. */
async function loadStaticWebAppRules() {
  const config = JSON.parse(await readFile(join(siteRoot, STATIC_WEB_APP_CONFIG_FILE), "utf8"));
  const navigationFallback = config.navigationFallback ?? {};
  return {
    fallbackPage: navigationFallback.rewrite ?? DEFAULT_FALLBACK_PAGE,
    fallbackExcludedExtensions: new Set((navigationFallback.exclude ?? []).flatMap(extensionsInPattern)),
    globalHeaders: config.globalHeaders ?? {},
    contentTypes: { ...CONTENT_TYPES, ...(config.mimeTypes ?? {}) },
  };
}

/** Maps a URL path to a path inside the site root; null when the path is malformed or would escape the root. */
function resolveSitePath(urlPath) {
  let decodedPath;
  try {
    decodedPath = decodeURIComponent(urlPath);
  } catch {
    return null;
  }
  const candidatePath = resolve(siteRoot, "." + decodedPath);
  const isInsideSiteRoot = candidatePath === siteRoot || candidatePath.startsWith(siteRoot + sep);
  return isInsideSiteRoot ? candidatePath : null;
}

/** Returns the file to serve for a path: the file itself, or the index.html of a directory; null when neither exists. */
async function findServedFile(candidatePath) {
  try {
    const candidateStats = await stat(candidatePath);
    if (candidateStats.isFile()) return candidatePath;
    const directoryIndexPath = join(candidatePath, "index.html");
    return candidateStats.isDirectory() && (await stat(directoryIndexPath)).isFile() ? directoryIndexPath : null;
  } catch {
    return null;
  }
}

/** Builds the request handler: serves site files, rewrites missing page routes to the fallback page, and answers missing assets with 404, as Static Web Apps does. */
function createSiteRequestHandler(rules) {
  return async (request, response) => {
    const candidatePath = resolveSitePath(new URL(request.url, "http://localhost").pathname);
    let servedFile = candidatePath ? await findServedFile(candidatePath) : null;
    if (!servedFile) {
      const isMissingAsset = !candidatePath || rules.fallbackExcludedExtensions.has(extname(candidatePath).toLowerCase());
      if (isMissingAsset) {
        response.writeHead(404, { ...rules.globalHeaders, "Content-Type": "text/plain; charset=utf-8" });
        response.end("Not found");
        return;
      }
      servedFile = join(siteRoot, rules.fallbackPage);
    }
    try {
      const fileBody = await readFile(servedFile);
      const contentType = rules.contentTypes[extname(servedFile).toLowerCase()] ?? DEFAULT_CONTENT_TYPE;
      response.writeHead(200, { ...rules.globalHeaders, "Content-Type": contentType, "Cache-Control": "no-store" });
      response.end(request.method === "HEAD" ? undefined : fileBody);
    } catch (error) {
      response.writeHead(500, { "Content-Type": "text/plain; charset=utf-8" });
      response.end("Could not read " + servedFile + ": " + error.message);
    }
  };
}

/** Starts the server on the first free port at or above firstPort and resolves with the port it bound. */
function listenOnFreePort(server, firstPort) {
  return new Promise((resolvePort, rejectPort) => {
    let candidatePort = firstPort;
    server.on("error", (error) => {
      const hasPortsLeft = candidatePort < firstPort + PORT_SEARCH_RANGE;
      if (error.code !== "EADDRINUSE" || !hasPortsLeft) {
        rejectPort(error);
        return;
      }
      candidatePort += 1;
      server.listen(candidatePort, LOOPBACK_HOST);
    });
    server.once("listening", () => resolvePort(candidatePort));
    server.listen(candidatePort, LOOPBACK_HOST);
  });
}

/** Runs a command in the site root and returns its trimmed output, or null when it is missing or fails. */
function runQuietly(command, commandArguments) {
  const commandRun = spawnSync(command, commandArguments, { cwd: siteRoot, encoding: "utf8" });
  return commandRun.status === 0 ? commandRun.stdout.trim() : null;
}

/**
 * Extracts "owner/repo" from a GitHub remote URL; null for any other host.
 * Output shape: "https://github.com/alice/company-website.git" → "alice/company-website"
 */
function ownerAndRepositoryOf(remoteUrl) {
  const githubRepository = remoteUrl.match(/github\.com[:/]([^/]+\/[^/]+?)(?:\.git)?\/?$/);
  return githubRepository ? githubRepository[1] : null;
}

/** Works out where pull requests from this clone will go, pointing GitHub CLI at the participant's fork when the clone is one. */
function resolvePullRequestTarget() {
  const originRepository = ownerAndRepositoryOf(runQuietly("git", ["remote", "get-url", "origin"]) ?? "");
  if (!originRepository) return { isForkReady: false, repository: null };
  if (originRepository.toLowerCase() === UPSTREAM_REPOSITORY) return { isForkReady: false, repository: originRepository };
  const isDefaultSet = runQuietly("gh", ["repo", "set-default", originRepository]) !== null;
  return { isForkReady: true, repository: originRepository, isDefaultSet: isDefaultSet };
}

/** Prints where the site runs and where pull requests will go, with the one command to fix a clone that cannot take pull requests. */
function printStartupSummary(port, pullRequestTarget) {
  const siteUrl = "http://localhost:" + port;
  const summaryLines = ["", "Muggle AI workshop site is running.", "  Open:   " + siteUrl, "  Pages:  " + siteUrl + "/pages/muggle-test.html"];
  if (pullRequestTarget.isForkReady) {
    summaryLines.push("  Pull requests go to your fork: " + pullRequestTarget.repository + (pullRequestTarget.isDefaultSet ? "" : " (if agents open them upstream, run  gh repo set-default " + pullRequestTarget.repository + ")"));
  } else {
    summaryLines.push("  This clone is not a fork, so an agent cannot open a pull request from it.", "  To fix: stop with Ctrl+C, run  gh repo fork --remote  here, then  npm start  again.");
  }
  summaryLines.push("  Stop:   Ctrl+C", "");
  console.log(summaryLines.join("\n"));
}

const firstPort = Number.parseInt(process.env.PORT ?? "", 10) || DEFAULT_PORT;
const staticWebAppRules = await loadStaticWebAppRules();
const siteServer = createServer(createSiteRequestHandler(staticWebAppRules));
try {
  const boundPort = await listenOnFreePort(siteServer, firstPort);
  printStartupSummary(boundPort, resolvePullRequestTarget());
} catch (error) {
  console.error("Could not start the site: " + error.message);
  process.exit(1);
}
