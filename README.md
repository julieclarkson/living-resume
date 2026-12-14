# Living Résumé

**Never update your résumé again.** Living Résumé works on top of Claude and ChatGPT: your AI does the talking and searching, Living Résumé does the remembering, checking, and building. One evidence-backed ledger builds your PDF, Word file, web page, JSON Resume, and LinkedIn packet, and you approve every line. Works in Claude Cowork and the ChatGPT desktop app with no coding, and in Codex, Cursor, VS Code, and Claude Code (skill + MCP server), or from the command line. Zero dependencies. No account, no server.

## Quick start
Living Résumé is free, and it's an early release that is still being tested: use it at your own risk, keep a copy of your original résumé, and read every file it builds before you send it. See the [Terms of use](https://living-resume.julieclarkson.com/terms).

From the command line (after downloading and unzipping it to your Downloads folder, below):
```bash
cd ~/Downloads/living-resume-main && node cli/living-resume.mjs init                                   # creates ~/Living-Resume
cd ~/Downloads/living-resume-main && node cli/living-resume.mjs import ~/Downloads/linkedin-export.zip # or a résumé .pdf / .docx / .txt
cd ~/Downloads/living-resume-main && node cli/living-resume.mjs review                                 # Approve · Edit · Reject · Later
cd ~/Downloads/living-resume-main && node cli/living-resume.mjs build && node cli/living-resume.mjs check  # every format → ~/Living-Resume/dist
```
In an AI tool, just say "start my résumé", "add this to my résumé", "assess my résumé inbox", "set up my design engineer résumé", "I'm applying to this job", or "publish my résumé".

## Install in your AI tool
Living Résumé isn't in any plugin store yet. Download it from this repo, then add it to your app.

**Download:** [living-resume-main.zip](https://github.com/julieclarkson/living-resume/archive/refs/heads/main.zip) (or **Code → Download ZIP** at the top of this page). It's always the latest version on `main`. To update later, download it again and repeat the same steps.

- **Claude desktop app (no coding):** don't unzip it. Open **Customize → Plugins**, select **+ → Upload plugin**, and choose `living-resume-main.zip`. Pick a folder for your résumé when asked, put your LinkedIn .zip (or old résumé) in it, then say "make my résumé from my LinkedIn". Claude runs everything and hands you the files. PDFs work without Chrome (a built-in fallback).
- **ChatGPT desktop app (no coding):** unzip it, add the unzipped `living-resume-main` folder as a marketplace, install Living Résumé from the Plugins Directory, pick a folder and put your LinkedIn .zip (or old résumé) in it, then in a local thread mention Living Résumé and say "make my résumé from my LinkedIn". Packaged as an OpenAI plugin: root `plugin.json`, `mcp.json`, `skills/`, and `.agents/plugins/marketplace.json`.
- **Claude Code:** unzip it, then `/plugin marketplace add ~/Downloads/living-resume-main` and `/plugin install living-resume@living-resume-marketplace` (skill, slash commands, and MCP server).
- **Codex:** unzip it, then `codex plugin marketplace add ~/Downloads/living-resume-main`, install it from the plugins list, and mention it with `$`. Or add only the MCP server: `codex mcp add living-resume -- node ~/Downloads/living-resume-main/mcp/server.mjs`, with `AGENTS.md` or `.codex/prompts/` for guidance.
- **Cursor / any MCP client:** unzip it and point the client at the server with the full path: `{"mcpServers":{"living-resume":{"command":"node","args":["/Users/you/Downloads/living-resume-main/mcp/server.mjs"]}}}`. VS Code (`.vscode/mcp.json`) uses a `servers` key: `{"servers":{"living-resume":{"type":"stdio","command":"node","args":["/Users/you/Downloads/living-resume-main/mcp/server.mjs"]}}}`. Needs Node.js 18 or newer.

For Claude Code, Codex, and MCP clients, keep the unzipped folder where it is: your app runs Living Résumé from it. If you move it, add it again from the new place.

All of these drive the same engine (CLI + MCP server); only install and wording differ. In hosts that don't load the skill (Cursor, VS Code, plain MCP clients), the `resume_guide` tool returns it.

### Leave a review
Living Résumé is new, and your review decides what gets fixed and built next. After your first résumé, [email julie@julieclarkson.com](mailto:julie@julieclarkson.com?subject=Living%20R%C3%A9sum%C3%A9%20review) with what worked, what didn't, and whether I can quote you.


## Commands
| Command | What it does |
|---|---|
| `init [folder] [--name] [--email] [--url]` | Start a workspace (default `~/Living-Resume`). Never overwrites. |
| `import <file or folder>` | LinkedIn export (.zip or folder), résumé .pdf / .docx / .txt / .md. Scanned first; every line becomes a proposal. |
| `review [approve\|edit\|reject\|later <id>]` | Decide each proposal. `approve-all <prefix>` only when you ask for it. |
| `propose '<json>'` | Write one proposal for review (for AI tools that can't write files; MCP `resume_propose`). |
| `fix-role <role-id> '<json>'` | Fix an imported role's title, org, location, start, end (MCP `resume_fix_role`). |
| `target ["the work you want next"]` | Show or save the rubric target (MCP `resume_set_target`). |
| `build` | PDF, DOCX, `index.html`, `resume.json`, LinkedIn packet, public report. |
| `check` | Privacy, private names, framing, plain voice, PDF pages and text, stale-build guard, quarantine. |
| `publish [--write \| --mark]` | Dry run (and how to put `dist/site/` online), copy into your site folder, or record a version you uploaded yourself. Never commits or pushes. |
| `linkedin [--done]` | Which LinkedIn fields changed since you last updated LinkedIn, with the text to paste. `--done` once you've pasted them. |
| `status` | Recording, queue, public lines, history. |
| `add "what you did" [--link …]` | Put new work in your résumé inbox. Nothing changes until your AI tool assesses it and you approve. |
| `inbox [all \| assessed <id> … \| skip <id> "why"]` | What's waiting, and each verdict. |
| `snippet` | A paragraph to paste into your projects so the agents you work with nominate wins. |
| `roles [new <slug> "Name" \| show <slug>]` | A version of your résumé per kind of role, built from approved lines only. |
| `apply <posting> [--role …] [--company …]` | Best-fit role version for one job, coverage report, private PDF/DOCX, logged. |
| `jobs [criteria \| find \| add \| today \| read \| note \| dismiss \| applied \| prep \| schedule]` | Daily job matches: what you're looking for (`resume/job-search.json`), the public boards (Greenhouse, Lever, Ashby, Workable, SmartRecruiters, Workday) of companies you choose plus listings your AI adds, scored against your approved résumé. Writes `jobs/today.html` with Apply buttons. Never applies for you. |

Use `--dir <folder>` or `LIVING_RESUME_DIR` to point at a workspace elsewhere.

## Free, at your own risk
Every feature is free: no license, no account, no store. A small "Kept current with Living Résumé" link shows at the bottom of your web page (never on the PDF); set `"credit": false` in `resume/settings.json` to remove it. Living Résumé is provided as is, without warranty; you approve every line and you're responsible for what you send or publish. See [LICENSE](LICENSE), the [Terms of use](https://living-resume.julieclarkson.com/terms), and [PRIVACY.md](PRIVACY.md). Job matches send only company board names and your job titles to those companies' public job boards; nothing else leaves your computer.

## Requirements
Node 18.17+. PDF: Google Chrome, Chromium, Edge, or Brave (or `CHROME_PATH`), else Python with reportlab. DOCX: macOS `textutil` or `pandoc` (without them, your AI makes the Word file from `dist/resume-print.html`). Optional: poppler (`pdftotext`) for PDF import and the PDF text check.

## Development
`npm test` runs the suite (node:test, no dependencies). See `docs/ARCHITECTURE.md`.
