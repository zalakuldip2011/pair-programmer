# pair-program
Discuss, Solve and Code together with your friends.

Tech Stack
- Real time updates using Web Sockets (ws library) and CRDT (using Y.js). 
- Livekit for Audio and Video integration.
- Express + Typescript for the backend
- Nextjs with tailwind css

## Join rooms
![Home](./frontend/public/image.png)

## Code Together
![Room](./frontend/public/code-together.png)

## AI Question generation (using Gemini)
![Question](./frontend/public/question.png)

## Review your solution
![Solution](./frontend/public/solution.png)

## Conflict management
Handled via Y.js (CRDT)

## Problem library
Open `/problems` to search and filter the seeded coding problems by difficulty and topic. From a room, participants can select, navigate, or randomly choose a problem; selections are synchronized to everyone in that room. Gemini-generated problems are saved to PostgreSQL.

Problem test submissions intentionally remain unavailable until an isolated code-execution sandbox is configured. Hidden test cases are stored server-side and are never included in problem retrieval responses.

## Room reliability

PostgreSQL stores room questions, selected language, workspace settings, and legacy room code. Yjs editor and whiteboard documents are saved as append-only updates and compacted into snapshots; reconnects load the snapshot and remaining updates before clients synchronize. Monaco text, Excalidraw elements, and embedded whiteboard files therefore survive refreshes, all participants leaving, and backend restarts. Workspace preferences also remain cached in browser storage, but PostgreSQL is the room's shared source of truth.

The host-controlled shared countdown is persisted too: its duration, running deadline, and paused remaining time are restored when participants reconnect or the backend restarts.

Participant presence and reconnect grace are temporary and process-local; empty in-memory rooms can expire without deleting their saved data. Run a single backend instance for live room presence and broadcasts; multiple replicas do not currently share real-time presence or fan out live events. Room IDs are not authenticated access controls, so do not treat an unguessable room name as authorization. Heartbeats, message-size/rate limits, connection limits, and optional origin allowlisting are configurable with the `ROOM_*` and `WS_*` variables in `backend/.env.example`. An empty origin allowlist accepts all origins; configure it for the deployed frontend.

The room host can independently make the shared code editor and whiteboard read-only for participants while retaining editing access. These controls are stored in PostgreSQL and restored when the room reconnects. They are collaboration UI permissions, not a security boundary against a participant deliberately sending raw Yjs updates.

## Running the app
Set the required backend and frontend environment files, then run:

```sh
docker compose up --build
```

Compose starts PostgreSQL, applies Prisma migrations, and seeds the initial problem library when the backend starts. PostgreSQL's local development credentials can be overridden with `POSTGRES_USER`, `POSTGRES_PASSWORD`, and `POSTGRES_DB`; use deployment secrets outside local development.

When running the backend directly on the host, set `DATABASE_URL` in `backend/.env` to a reachable PostgreSQL instance; replace the placeholders in `backend/.env.example` with its real username, password, and database name. Then run `npm run dev` from `backend/` to apply migrations, seed problems, and watch the TypeScript server. Docker Compose supplies its own `db`-hosted URL, so start the backend through Compose when using its PostgreSQL container.

`npm run build` only compiles TypeScript, so it can run while the backend is active without trying to replace Prisma's loaded Windows engine DLL. After changing `backend/prisma/schema.prisma`, stop the backend and run `npm run db:generate` from `backend/` before building or testing; Prisma generation cannot replace the engine while a running backend has it loaded.

## Production deployment

The simplest fit for this architecture is Vercel for the Next.js frontend and a single long-running WebSocket backend service (for example, Render) with managed PostgreSQL. The backend keeps participant presence and live broadcasts in process memory, so do not run multiple backend instances without first adding shared presence and pub/sub.

For Vercel, import the repository, set the project Root Directory to `frontend`, and enable **Include source files outside of the Root Directory** so the build can access `shared/`. Add these Production environment variables:

- `NEXT_PUBLIC_API_URL=https://<your-backend-host>`
- `NEXT_PUBLIC_ENVIRONMENT=PRODUCTION`
- `NEXT_PUBLIC_LIVEKIT_URL=wss://<your-livekit-host>`

For the backend service, build from the repository root with `cd backend && npm install && npm run db:generate && npm run build`, and start with `cd backend && npm start`. Configure `DATABASE_URL`, `WS_ALLOWED_ORIGINS` (comma-separated exact Vercel origins), `LIVEKIT_API_KEY`, `LIVEKIT_API_SECRET`, and `GEMINI_API_KEY` if AI problem generation is enabled. The start script applies pending Prisma migrations and seeds the problem library. Keep the backend at one instance for now, and use a managed PostgreSQL database with persistent storage.

Vercel has introduced WebSocket support for Functions in public beta, but this backend is currently a standalone HTTP server with process-local participant state; deploying it there would require adapting the server to Vercel Functions and adding shared state/pub-sub before scaling. The existing reconnect logic is important because function WebSocket connections have maximum lifetimes.

Run the backend persistence, room lifecycle, reconnection, and synchronization tests against a migrated PostgreSQL database. The frontend unit tests do not require the database:

```sh
npm --prefix backend test
npm --prefix frontend test
```