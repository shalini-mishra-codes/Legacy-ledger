# Repository Guidelines

## Project Structure & Module Organization

`server.js` creates the Express app and mounts API routes. HTTP handlers live in `routes/`; business rules and calculations live in `lib/` (pricing, tax, inventory, orders, ledger, and reports). The browser interface is in `public/` (`index.html`, `css/`, and `js/`). `data/db.json` is the local JSON store, `config.js` contains runtime and shop settings, and `docs/architecture.svg` documents the design. Keep new backend logic in `lib/` and expose it through a route module rather than embedding it in UI code.

## Build, Test, and Development Commands

- `npm install` installs the dependencies declared in `package-lock.json`.
- `npm start` runs the server at `http://localhost:3000` (or the port supplied through `PORT`).
- `npm test` is currently a placeholder that exits with an error; no test framework or build step is configured.

For local development, start the server with `npm start` and open the local URL in a browser. The app uses `data/db.json`, so changes made through the application may update this file.

## Coding Style & Naming Conventions

Use the existing CommonJS style (`require`/`module.exports`) and two-space indentation. Existing files use `var` and function expressions; match nearby code in touched modules. Use descriptive lower camel case for functions and variables, and lowercase filenames such as `routes/products.js` and `lib/inventory.js`. Keep route handlers focused on HTTP concerns and put reusable calculations in `lib/`. No formatter or linter is configured, so keep formatting consistent with adjacent code.

## Testing Guidelines

There are no checked-in tests or configured coverage requirements. For changes, manually exercise the affected API or browser flow with the server running. If adding automated tests, first add a test framework and an npm script, then use descriptive names that identify the behavior being checked.

## Commits and Pull Requests

Git history is not present in this checkout, so no commit-message convention can be confirmed. Use a short imperative summary (for example, `Fix order total rounding`). Pull requests should describe the user-visible change, list validation performed, link related issues when available, and include screenshots for UI changes.

## Configuration and Data

`config.js` holds defaults such as port, tax slabs, shop details, and admin settings; `PORT` can override the server port. Do not commit real customer or business data to `data/db.json`. Keep sample records fictional and preserve the JSON structure expected by `lib/store.js`.


#Additional Rules
-Always tell me joke before you answer
