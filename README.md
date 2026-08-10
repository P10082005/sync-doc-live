# SyncDoc Live

This is the integrated project. It uses React/Vite for the frontend, Express and Socket.IO for the API, and MongoDB/Mongoose for persistence. The original source folders are unchanged.

## Local setup

Use `npm.cmd` from Windows PowerShell if PowerShell blocks `npm.ps1`:

```powershell
cd "C:\Users\DELL\Desktop\Sync-doc main\live"
npm.cmd run install:all
Copy-Item backend\.env.example backend\.env
Copy-Item frontend\.env.example frontend\.env
```

Set `MONGODB_URI` and a long local `API_KEY` in `backend/.env`. Set the same key as `VITE_API_KEY` in `frontend/.env`, then open two terminals:

```powershell
npm.cmd run dev:backend
```

```powershell
npm.cmd run dev:frontend
```

Open the Vite address (normally `http://localhost:5173`). Create, open, save, and delete documents from **My Documents** to exercise `frontend → /api/documents → Express → MongoDB`.

## Deployment: Vercel + Render + MongoDB Atlas

This stack fits the actual MongoDB/Express application and supports a small zero-cost demo. Atlas offers a Free cluster, while Render offers free web services that spin down after 15 minutes of inactivity. These services have usage and capacity limits and are not suitable for a production workload with uptime guarantees.

1. Create an Atlas Free cluster and database user using [database/atlas-setup.md](database/atlas-setup.md). Keep the connection string private.
2. Push this project to a Git repository. In Render, create a **Web Service** from the repository, set its root directory to `live/backend`, build command to `npm ci`, start command to `npm start`, and health-check path to `/health`. The included `render.yaml` provides the same setup when Render is pointed at the `live` directory.
3. Set these Render environment variables:

   ```text
   NODE_ENV=production
   MONGODB_URI=<your Atlas connection string>
   API_KEY=<long random value>
   CLIENT_ORIGIN=https://<your-vercel-project>.vercel.app
   ```

4. Deploy the API and confirm `https://<your-render-service>.onrender.com/health` returns `status: ok`.
5. In Vercel, import the same repository with root directory `live/frontend`. Vercel runs the Vite build automatically. `frontend/vercel.json` ensures React routes work on refresh.
6. Set Vercel production environment variables, then redeploy:

   ```text
   VITE_API_URL=https://<your-render-service>.onrender.com
   VITE_API_KEY=<same value as Render API_KEY; demo-only>
   ```

7. Update Render's `CLIENT_ORIGIN` with the final Vercel URL if it differs, redeploy the API, then create and save a document in the deployed site.

## Security note

The original login form is a frontend-only demonstration; it does not register users, verify passwords, or create sessions. A `VITE_*` API key is visible to every browser user, so it is **not authentication** and must not protect private documents in a real public deployment. The application is deployable as a shared demo. A true production deployment requires an agreed user/authentication design (accounts, password reset, document ownership and authorization); that system was not present in the source project.

## API

- `GET /health`
- `GET, POST /api/documents`
- `GET, PUT, DELETE /api/documents/:id`
- AST node routes: `/api/documents/:id/nodes/:nodeId`
- Socket.IO: `join-document` and `document-change`
