# Repository Guidelines

## Project Structure & Module Organization
- `frontend/` contains the active React app.
- `frontend/src/` holds application code: `App.js`, flow UI files (`ui.js`, `toolbar.js`, `submit.js`, `store.js`), and node components in `frontend/src/nodes/`.
- `frontend/public/` stores static assets and HTML entry files.
- `backend/` exists but is currently empty; treat it as reserved for future API/server code.
- Keep new feature code close to related modules (for example, new flow node types under `frontend/src/nodes/`).

## Build, Test, and Development Commands
Run commands from `frontend/`:
- `npm install` installs dependencies.
- `npm start` runs the development server (Create React App).
- `npm test` launches the Jest test runner in watch mode.
- `npm run build` creates a production bundle in `frontend/build/`.
- `npm run eject` exposes CRA config (one-way change; avoid unless required).

## Coding Style & Naming Conventions
- Use JavaScript/JSX with 2-space indentation and semicolons, matching current files.
- Prefer functional React components and hooks (`useState`, etc.).
- Component files use `camelCase` filenames with exported `PascalCase` components (for example, `inputNode.js` exports `InputNode`).
- Keep node IDs and handle IDs descriptive and stable (for example, ``${id}-value``, ``${id}-output``).
- Follow ESLint via `react-app` and `react-app/jest` presets from `frontend/package.json`.

## Testing Guidelines
- Testing stack is Jest + React Testing Library (`@testing-library/react`, `jest-dom`, `user-event`).
- Place tests as `*.test.js` beside the source file or in `frontend/src/__tests__/`.
- Prioritize behavior tests for node rendering, handle wiring, and toolbar/submit actions.
- Run `npm test` before opening a PR.

## Commit & Pull Request Guidelines
- This directory currently has no accessible `.git` history, so use Conventional Commits by default:
  - `feat: add dynamic text node resizing`
  - `fix: prevent duplicate handle ids`
- Keep commits focused and small.
- PRs should include:
  - clear summary of what changed and why,
  - linked issue/ticket (if available),
  - screenshots or short recordings for UI changes,
  - test notes (`npm test`, manual flow tested).

## Security & Configuration Tips
- Do not commit secrets or environment-specific tokens.
- Keep runtime config in environment files (for example, `.env.local`) and ignore them in Git.
- Review third-party package changes in `package-lock.json` during dependency updates.
