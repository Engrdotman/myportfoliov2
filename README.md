# Hazzan Adedotun — Developer Portfolio

Portfolio frontend built with React and Vite. The contact service uses Express, PostgreSQL and Resend.

## Run locally

1. Install frontend dependencies with `npm install`.
2. Start the frontend with `npm run dev`.
3. Start the contact API in another terminal with `npm run server`.

The frontend runs at `http://127.0.0.1:5174`. Set `VITE_API_URL` in the root `.env` to the Express API origin when it is not the configured hosted API. Configure PostgreSQL and Resend values in `server/.env`; do not commit environment files.

## Contact database

After configuring PostgreSQL, initialize or update the contacts table by calling the API's `/setup-db` endpoint once. Contact submissions require name, email, subject and message.

## Admin login configuration

Set `ADMIN_USERNAME` and `ADMIN_PASSWORD` in the project-root `.env` or `server/.env` for local development, or as environment variables in the backend hosting service. When started from `server/`, the API loads `server/.env` first and uses the project-root `.env` for any missing values. Restart the Express server after changing credentials. Restart Vite after changing `VITE_API_URL`. The admin screen remains a local content editor; it is not a production authentication system.

## Images

Use the paths and filenames in [`public/images/ASSET-GUIDE.md`](public/images/ASSET-GUIDE.md). The page shows placeholders until your image files are added.

## Project structure

- `src/` — React application, components, theme and content data.
- `public/images/` — static portfolio images and asset guide.
- `server/` — Express API, PostgreSQL models and contact email integration.
