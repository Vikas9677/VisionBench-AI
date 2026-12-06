# VisionBench AI — No API edition

This is a static, GitHub Pages-friendly dashboard. It does not require Gemini, an API key, a server, or a database to open the dashboard.

## Open locally
1. Extract this ZIP.
2. Open the `frontend` folder in VS Code.
3. Open `index.html` in a browser, or use VS Code Live Server.

## Working controls
- Overview / Evaluations / Reports / About navigation scrolls to sections.
- Run sample test saves a clearly labelled demo run in browser LocalStorage.
- Refresh reloads the saved local dashboard state.
- Download JSON exports the visible report and demo run history.
- Clear saved runs removes only demo history after confirmation.
- Mobile menu opens and closes the sidebar.

## Important honesty note
The sample test is a front-end demonstration, not an actual AI inference or model benchmark. The dashboard currently uses the sample result 89 correct / 21 incorrect / 80.91% from the earlier test run.

## GitHub Pages
Upload the contents of this folder to a GitHub repository. In repository Settings → Pages, select the branch and root (or `/docs` if you place the site there). GitHub Pages hosts static files, so this edition works without a Python server.

## Later integration
Your Python image generator, question generator and evaluator can be connected in a later version. Do not put private API keys in frontend JavaScript or commit them to GitHub.
