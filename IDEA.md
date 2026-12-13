# Multiplex AI — Company Website (Draft)

## Positioning
**Multiplex AI** builds an **agentic platform** that enables AI for every creator to build more.

We ship products on a shared agentic framework:
- **Muggle AI** (muggle-ai.com) helps you **ship faster to your taste without breaking anything**. We make an acceptance loop that uses your product on your behalf and holds your AI accountable for anything wrong, so you only review finished work. Your taste profile gets applied to every project, agent and platform. Our own team went from **3 to 37 merged pull requests a day** with Muggle Works, our AI agent harness.
- **Muggle Test** (SMB): an acceptance loop that uses your product on your behalf and holds your AI accountable for anything wrong, so you only review finished work.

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
Muggle AI helps you ship faster to your taste without breaking anything.
- The acceptance loop uses your product on your behalf
- It holds your AI accountable for anything wrong
- You only review finished work

### Muggle Test
For SMBs that want to review only finished work:
- Describe intent → run repeatedly → get evidence-first reports
- Outcome-first: confidence + shareable proof

## How to run locally
Open `index.html` directly in a browser, or serve the folder:

```bash
cd multiplex-static-website
python3 -m http.server 8000
# open http://localhost:8000
```
