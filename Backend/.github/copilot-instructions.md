# Copilot Instructions for RatingApp Backend

## Project Overview
- This is a Node.js backend for a rating application, using Express.js and ESM modules.
- Main entry: `src/app.js` (sets up Express, session, CORS, routers, and static files).
- Routers are split by user type: `src/router/UserRouter.js`, `AdminRouter.js`, `StoreOwnerRoute.js`.
- Controllers are in `src/controler/`, models in `src/model/`.
- Data flows: HTTP requests → Router → Controller → Model → DB.

## Key Patterns & Conventions
- All routers use Express's built-in `Router` (not the `router` npm package).
- Controllers export functions directly (e.g., `export const addAdmin = ...`).
- Models encapsulate DB logic, typically returning promises.
- Passwords are hashed with bcrypt before DB insert/update.
- Session management uses `express-session` with cookies (see `src/app.js`).
- CORS is configured for React frontend on `localhost:5173`.
- Static files served from `/public` and `/uploads`.
- Views use EJS, but most routes are API endpoints.

## Developer Workflows
- Start server: `nodemon src/app.js` or via main entry (`index.js` may re-export or wrap app).
- Environment variables loaded via `dotenv` (`configDotenv()` in `src/app.js`).
- HTTP requests for testing are in `requests/` (`admin.http`, `normeluser.http`).
- No test framework or build step detected; code runs directly.

## Integration Points
- Database logic is abstracted in `src/model/` (DB connection details may be in `db.js`).
- External dependencies: `express`, `bcrypt`, `dotenv`, `cors`, `express-session`.
- React frontend expected at `localhost:5173` (CORS).

## Project-Specific Advice
- Always use ESM imports (`import ... from ...`) and ensure `"type": "module"` in `package.json`.
- Do not use the `router` npm package; only Express's router.
- When adding new routes, follow the pattern: Router → Controller → Model.
- For new DB logic, add functions to the appropriate model file and call from controllers.
- Use the HTTP files in `requests/` for manual API testing.

## Example: Adding a New Admin API
- Add controller function to `src/controler/AdminControler.js`.
- Add model function to `src/model/AdminModel.js`.
- Register route in `src/router/AdminRouter.js`.

## Key Files & Directories
- `src/app.js`: Express setup, middleware, router registration.
- `src/router/`: Route definitions by user type.
- `src/controler/`: Business logic for each route.
- `src/model/`: DB access functions.
- `db.js`: Likely DB connection setup.
- `requests/`: HTTP request samples for manual API testing.

---
If any section is unclear or missing, please specify what needs improvement or what workflows you want documented further.
