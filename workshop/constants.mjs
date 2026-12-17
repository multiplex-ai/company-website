/** Port the workshop server tries first; it moves up to the next free port when this one is taken. */
export const DEFAULT_PORT = 8000;

/** How many ports above the first one the server tries before giving up. */
export const PORT_SEARCH_RANGE = 20;

/** Address the server binds to; loopback keeps it off the network and avoids firewall prompts. */
export const LOOPBACK_HOST = "127.0.0.1";

/** Content types for the file extensions the site serves; the Static Web Apps config can override them. */
export const CONTENT_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".gif": "image/gif",
  ".ico": "image/x-icon",
  ".webp": "image/webp",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".pdf": "application/pdf",
  ".txt": "text/plain; charset=utf-8",
};

/** Content type for an extension missing from CONTENT_TYPES. */
export const DEFAULT_CONTENT_TYPE = "application/octet-stream";

/** The Azure Static Web Apps config whose routing rules and headers the server mirrors. */
export const STATIC_WEB_APP_CONFIG_FILE = "staticwebapp.config.json";

/** Page served for a missing route when the config names none. */
export const DEFAULT_FALLBACK_PAGE = "/index.html";

/** The upstream repository a plain clone points at, where participants cannot push. */
export const UPSTREAM_REPOSITORY = "multiplex-ai/company-website";
