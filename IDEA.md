# Multiplex AI — Company Website (Draft)

## Positioning
**Multiplex AI** builds an **agentic platform** that enables AI for every creator to build more.

We ship products on a shared agentic framework:
- **Muggle AI** (consumer): create AI agents with customized skills using a **visualized teaching studio**.
- **Muggle Test** (SMB): use the same agentic foundation to reduce the **cost and efficiency pain** of web testing for under-resourced teams.

## Suggested Site Map
- `/` Home
- `/pages/platform.html` Platform (agentic framework)
- `/pages/muggle-ai.html` Muggle AI
- `/pages/muggle-test.html` Muggle Test
- `/pages/about.html` About
- `/pages/contact.html` Contact

## Page Goals
### Home
Explain in under 10 seconds:
1) what Multiplex AI is building  
2) why it matters  
3) the two products and who they’re for  

### Platform
Introduce the agentic framework:
- Agents (goal-driven AI with tools)
- Skills (reusable capabilities taught visually)
- Studio (teaching + iteration)
- Evaluation (repeatable runs, evidence, improvement loops)

### Muggle AI
A consumer creator tool:
- Teach skills in Studio
- Create agents in Workbench
- Collaborate with agents in chat

### Muggle Test
For SMBs without QA orgs:
- Describe intent → run repeatedly → get evidence-first reports
- Outcome-first: confidence + shareable proof

## Assets Included
This static site package includes **rendered images from your PDFs**:
- `How to use Muggle AI.pdf` (page render snapshots)
- `Muggle Test One-pager (English).pdf` (page render snapshots)

## How to run locally
Open `index.html` directly in a browser, or serve the folder:

```bash
cd multiplex-static-website
python3 -m http.server 8000
# open http://localhost:8000
```
