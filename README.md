# Coding Platform

A LeetCode-style coding platform. The repository is a monorepo: the frontend and the backend live in separate folders.

## Structure

```
coding-platform/
├── frontend/   # React + Vite + Redux Toolkit + Tailwind CSS + DaisyUI
├── backend/    # API server (work in progress)
```

## Features

- Signup and login with `react-hook-form` + `zod` validation
- Password visibility toggle on the signup form
- Session restored on page load via `GET /user/check`, with a spinner while it resolves
- Problem list with difficulty, tag and solved-status filters
- Logout from the navbar

## Routes

| Path       | Page                                       |
| ---------- | ------------------------------------------ |
| `/`        | Problem list (redirects to `/signup` if not signed in) |
| `/login`   | Login                                      |
| `/signup`  | Signup                                     |

## Frontend

```bash
cd frontend
npm install
npm run dev
```

The app expects the API at `http://localhost:3000` and sends requests with credentials enabled, so sessions are carried by an HTTP-only cookie. See `frontend/utils/axiosClient.js`.

### API endpoints used

- `POST /user/register` – create an account
- `POST /user/login` – sign in
- `GET /user/check` – restore the current session
- `POST /logout` – sign out
- `GET /problem/getAllProblem` – list problems
- `GET /problem/problemSolvedByUser` – problems solved by the current user

## Tooling

- **Build:** `npm run build` (inside `frontend/`)
- **Lint:** `npm run lint` (inside `frontend/`)
