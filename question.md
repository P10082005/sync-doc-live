# SyncDoc Live Review Questions

## 1. What is the architecture of this project?
- This project is split into a frontend React/Vite app and a backend Node.js/Express API with MongoDB via Mongoose.
- The frontend lives in `frontend/` and the backend lives in `backend/`.

## 2. What does the backend API do?
- It provides REST endpoints for documents: create, read, update, delete.
- It also supports AST node patching and deletion via `/documents/:id/nodes/:nodeId`.
- It includes a health check route at `/health`.

## 3. How is data modeled in MongoDB?
- Documents are stored in `backend/models/Document.js` with fields `title`, `content`, and `nodes`.
- `nodes` is an array of nested `AstNode` schema objects defined in `backend/models/AstNode.js`.
- Each document also stores timestamps automatically.

## 4. What validation is implemented for document nodes?
- `DocumentSchema.pre('save')` runs `validateNodes`.
- It enforces `type` as a non-empty string.
- Heading nodes require `props.level` between 1 and 6.
- List nodes require child nodes of type `list_item`.
- Nested children are validated recursively.

## 5. How does the backend protect its API?
- `backend/middleware/apiKey.js` checks the `x-api-key` header against `process.env.API_KEY`.
- If missing or invalid, it returns `401 Unauthorized`.
- The `documents` routes are protected by this middleware.

## 6. How is sanitization handled?
- HTML content is sanitized in `backend/services/sanitize.js` using `dompurify` and `jsdom`.
- The backend sanitizes `content` before saving documents and before exporting HTML.

## 7. How does the backend handle errors?
- A global error handler in `backend/middleware/errorHandler.js` logs the error and returns JSON with `error`.
- It uses the response status if already set, otherwise returns `500`.

## 8. What real-time collaboration support is included?
- Socket.IO is configured in `backend/socket/socket.js`.
- Clients can `join-document` rooms and receive `document-loaded` data.
- `document-change` updates the database and broadcasts changes to other clients in the room.

## 9. What frontend framework and libraries are used?
- React with TypeScript and Vite.
- `react-router-dom` for routing, `lucide-react` for icons.
- `axios` is not used; the frontend uses `fetch` via `frontend/src/lib/api.ts`.
- Tailwind CSS is configured via Vite plugins.

## 10. How does the frontend authenticate users?
- The frontend stores a token in `localStorage` under `syncdoc-token`.
- It protects routes with `ProtectedRoute` and `PublicRoute` in `frontend/src/App.tsx`.
- The demo auth endpoints are `/api/auth/login`, `/api/auth/register`, and `/api/auth/me`.

## 11. How does the frontend call the backend API?
- `frontend/src/lib/api.ts` builds requests to `VITE_API_URL` or `http://localhost:4000` during development.
- It sets `Content-Type: application/json`, `Authorization: Bearer <token>`, and `x-api-key` if configured.
- Document requests use `/api/documents` endpoints.

## 12. What happens when the backend API is unavailable?
- The document list and document fetch methods in `frontend/src/lib/api.ts` fall back to demo data.
- This keeps the UI functional even if the real API cannot be reached.

## 13. How does document saving work in the editor?
- The editor uses a `contentEditable` div and `document.execCommand` for formatting.
- `handleSave` sends the current title and inner HTML to the backend with `documentsApi.create` or `documentsApi.update`.
- New documents are created at `/api/documents`, existing documents are updated via `/api/documents/:id`.

## 14. Which frontend page loads documents?
- `frontend/src/pages/DocumentsPage.tsx` loads document metadata and renders cards for each document.
- It also supports a search filter and delete action.

## 15. How is deployment described in the README?
- Backend can deploy to Render with `backend/` as root, `npm ci` build, and `npm start` start command.
- Frontend can deploy to Vercel from `frontend/` with `VITE_API_URL` and `VITE_API_KEY` environment variables.
- MongoDB Atlas is used for production persistence.

## 16. What are the key security limitations of this demo?
- The frontend-only login is not a true authentication system.
- `VITE_API_KEY` in the browser is visible to users and is not secure for private data.
- Real production requires proper authorization, user ownership, and secure session management.

## 17. What would you improve if this became production-ready?
- Implement secure user accounts, hashed passwords, and authorization per document.
- Move API keys and secrets out of client-visible configuration.
- Add server-side input validation, rate limiting per user, and stronger CORS rules.
- Replace `document.execCommand` with a modern rich text editor or content-editing library.
