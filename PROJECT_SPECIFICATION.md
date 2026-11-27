# Pair Programmer — Project Specification

This document describes the Pair Programmer application and provides a build brief for recreating or extending it with an AI coding assistant. It is based on the current repository. It distinguishes implemented behavior from limitations and future ideas so that an implementation does not accidentally present planned features as existing ones.

## 1. Project overview

**Product name:** Pair Programmer  
**Suggested expanded title:** Pair Programmer — Real-Time Collaborative Coding and Interview Practice  
**Product type:** Browser-based, room-oriented collaboration and coding-practice application.

Pair Programmer lets people work together in a shared online room. Participants can edit code and a whiteboard in real time, communicate using audio/video, work through AI-generated coding questions, run code, and request AI feedback on a solution.

### Problem addressed

Remote programming practice often involves several disconnected tools for editing, talking, drawing diagrams, and reviewing solutions. Pair Programmer brings these activities into one browser-based workspace organized around a room.

### Primary users

- Developers practicing coding or interview questions together.
- An interviewer and candidate conducting a collaborative coding session.
- Students or peers discussing code and algorithms remotely.

There are no distinct account roles in the current implementation. A participant joins by entering a display name.

## 2. Scope and feature inventory

### Implemented

1. **Room entry**
   - Landing page accepts a room name.
   - Room names must be at least two characters and cannot contain spaces through the landing-page form.
   - A participant enters a username before joining a room.
   - There is no account registration or sign-in.

2. **Participant presence**
   - The room displays the list/count of connected participants.
   - Participant identity is separate from the display name and remains stable for the browser tab.
   - Short disconnects retain participant presence during the reconnect grace period.
   - Capacity, heartbeat, message size/rate, connection rate, reconnect grace, and idle cleanup have configurable limits.
   - Room presence is held in backend memory and is not shared across backend instances.

3. **Collaborative code editor**
   - Monaco Editor provides the coding surface.
   - Yjs synchronizes the editor document through a WebSocket provider and `y-monaco`.
   - The shared Yjs text is named `monaco`.
   - Available language selections are JavaScript, Python, Java, and C++.
   - The selected language is shared through room WebSocket events.

4. **Collaborative whiteboard**
   - Excalidraw provides a drawing canvas.
   - Individual whiteboard elements are stored in the Yjs map named `whiteboard-elements` to reduce concurrent scene replacement.
   - Existing JSON scenes in the legacy `whiteboard` Yjs text are migrated when the map is empty.
   - The canvas has an export-to-PNG action.

5. **Audio/video**
   - LiveKit provides room audio/video.
   - Camera and microphone controls are available.
   - The browser requests media permissions.
   - Screen sharing is disabled in the current component configuration.

6. **AI-assisted coding practice**
   - The backend asks Google Gemini for structured coding questions matching the problem-library schema.
   - Generated problems are stored in PostgreSQL with sample cases and hidden test cases.
   - Participants can submit the current question and shared editor text for AI feedback.
   - Feedback includes analysis and suggested improvements and is broadcast to other room participants.

7. **Problem library**
   - `/problems` provides searchable problems with Easy, Medium, and Hard filters and all ten topic filters.
   - Problems include a unique ID, title, description, topic, constraints, examples, optional hints, and server-side test cases.
   - Participants can select problems in a room, move to the previous or next problem, or choose one at random.
   - The selected problem and problem ID are synchronized using the existing `QUESTION_CHANGE` / `QUESTION_UPDATE` messages.
   - Problem retrieval responses never include sample/hidden test-case records; examples are returned separately.
   - The submission endpoint validates requests but returns HTTP 503 until an isolated code-execution sandbox is configured.

8. **Code execution**
   - The backend accepts JavaScript, Python, Java, and C++.
   - Output and errors are shown in the room UI.
   - The backend currently limits submitted code to 50,000 characters and applies a five-second timeout to each process step.
   - Execution uses a temporary working directory that is removed after the process completes.

9. **Interview timer and editor information**
   - The room includes a manually started 30-minute timer with pause/reset controls.
   - The editor UI displays line count, non-empty line count, character count, and cursor line.
   - The timer runs in the browser; it is not synchronized or enforced by the server.

10. **Theme**
   - Light, dark, midnight, OLED, and system themes are available.
11. **Workspace layout and preferences**
   - Four workspace presets are available: Coding, Whiteboard, Interview, and Focus.
   - Desktop panels can be resized and shown or hidden; mobile uses tabs to switch between panels.
   - Question, whiteboard, editor, participants, and output remain available as workspace panels.
   - Layout sizes, visible panels, theme, editor font size, word wrap, and minimap preferences are saved with the room in PostgreSQL; browser storage is a local fallback/cache.
   - Room and editor connection state and save status are shown in the workspace.
   - The editor supports copy, reset for all room participants, formatting when Monaco provides a formatter, font-size adjustment, word wrap, and minimap settings.

### Explicitly not present

- User accounts, login, or authentication.
- Saved session history or project files.
- Server-authoritative shared interview timer.
- Enabled screen sharing.
- A hardened isolation environment for untrusted code execution.

## 3. Technology stack

Versions below are those declared in the repository manifests when this specification was written.

### Frontend

- Next.js **15.4.6** using the App Router.
- React and React DOM **19.1.0**.
- TypeScript **5.x**.
- Tailwind CSS **4.x**.
- Monaco Editor through `@monaco-editor/react`.
- Yjs **13.6.27**, `y-websocket` **3.x**, and `y-monaco` for shared editing.
- Excalidraw **0.18.x** for the whiteboard.
- LiveKit React components **2.9.x** and LiveKit client libraries for media.
- Radix UI-based components, `lucide-react`, `sonner`, and `next-themes` for UI controls, icons, notifications, and theme support.

### Backend

- Node.js, using the `node:18` Docker base image.
- Express **5.1.x** and TypeScript **5.9.x**.
- `ws` **8.18.x** for room WebSockets.
- `@y/websocket-server` for Yjs WebSocket connections.
- `@google/genai` **1.x** for Gemini.
- `livekit-server-sdk` **2.x** for LiveKit access tokens.
- `dotenv` for local environment configuration.

### Code execution runtimes in the backend image

- Node.js for JavaScript.
- Python 3 for Python.
- OpenJDK 17 for Java.
- `g++` for C++.

### Deployment and routing

- Docker and Docker Compose.
- Caddy 2 Alpine as an optional HTTPS reverse proxy.
- A Docker bridge network connects the frontend, backend, and proxy.

## 4. High-level architecture

```mermaid
flowchart LR
    Browser[Participant browser]
    Frontend[Next.js frontend :3000]
    Backend[Express and WebSocket backend :8080]
    RoomManager[Ephemeral room presence manager]
    RoomRepository[PostgreSQL room repository]
    Yjs[Yjs WebSocket document service]
    Gemini[Google Gemini API]
    LiveKit[LiveKit service]
    Caddy[Caddy reverse proxy :80/:443]

    Browser -->|HTTPS application traffic| Caddy
    Caddy -->|web pages| Frontend
    Caddy -->|/api, /livekit, room WebSockets| Backend
    Backend --> RoomManager
    RoomManager <-->|load and persist room data| RoomRepository
    Browser <-->|Yjs document updates| Yjs
    Yjs <-->|snapshots and append-only updates| RoomRepository
    Frontend -->|HTTP API calls| Backend
    Backend -->|question and feedback requests| Gemini
    Backend -->|temporary access token| Frontend
    Frontend <-->|audio/video| LiveKit
```

In the current backend, the Yjs WebSocket service is attached to the same HTTP server as Express and the room WebSocket server. The diagram separates it conceptually because it serves a different protocol/document channel.

### Main components

| Component | Responsibility |
|---|---|
| Next.js frontend | Landing page, room interface, editor, whiteboard, participant display, media controls, question and feedback UI |
| Express API | Problem retrieval/generation, code execution, Gemini solution feedback, LiveKit token endpoint |
| PostgreSQL and Prisma | Persistent problem metadata, room questions/settings, legacy code, and Yjs snapshots/updates |
| Room manager and WebSocket handler | Temporary participant identity/presence, reconnect grace, room capacity, and persisted question/language/settings synchronization |
| Yjs WebSocket handler | Synchronization and durable snapshot/update storage for editor text and whiteboard elements/files |
| Gemini | Generate coding questions and educational solution feedback |
| LiveKit | Real-time audio/video transport and room participation |
| Caddy | Route browser HTTPS, API requests, and WebSocket upgrades to application services |

## 5. Repository map

```text
backend/
  src/
    index.ts                   # Creates HTTP server and attaches WebSockets
    config/config.ts           # Loads Gemini configuration
    http/server.ts             # Express middleware and route mounting
    http/routes/api.ts         # Test, execution, question, and feedback APIs
    http/routes/problems.ts    # Problem library, generation, and submissions
    http/routes/livekit.ts     # LiveKit token endpoint
    db/prisma.ts               # Shared Prisma client
    problems/repository.ts     # Problem persistence queries
    types/room.ts              # In-memory room state type
    utils/broadCast.ts         # Room message broadcast helper
    ws/socket.ts               # Room and Yjs WebSocket protocol handling
  Dockerfile                   # Backend plus code execution runtimes
  prisma/                      # PostgreSQL schema, migrations, and seed data
  package.json

frontend/
  app/page.tsx                 # Landing page and room-name entry
  app/problems/page.tsx        # Searchable problem library
  app/room/[id]/page.tsx       # Room, editor, collaboration, and practice UI
  components/Livekit.tsx       # LiveKit participant/media UI
  components/Whiteboard.tsx    # Yjs-connected Excalidraw canvas
  components/submissionModal.tsx # AI feedback modal
  components/ui/               # Reusable UI controls
  lib/api.ts                   # HTTP and WebSocket base URL selection
  lib/type.ts                  # Question, feedback, and API types
  public/                      # Icons, sounds, and screenshots
  Dockerfile
  package.json

docker-compose.yml             # Frontend, backend, and Caddy services
Caddyfile                      # Reverse-proxy and TLS configuration
```

## 6. User journeys

### Join a room

1. The user enters a room name on the landing page.
2. The frontend navigates to `/room/{roomId}`.
3. The user enters a username.
4. The frontend reuses or creates a participant ID and requests a LiveKit token using that ID and the separate display name.
5. On successful response, the frontend sends `JOIN_ROOM` over the room WebSocket.
6. The backend restores or creates durable room state and sends a participant snapshot, selected language, question, and workspace settings.
7. The frontend joins the LiveKit room and connects to the Yjs document for the room.
8. If the room WebSocket disconnects, the frontend retries with exponential backoff and rejoins using the same participant ID.

### Collaborate on code

1. The room page creates a Yjs document and connects to the `yjs-{roomId}` document.
2. `y-monaco` binds the document's `monaco` text to Monaco Editor.
3. Yjs propagates edits between clients and persists updates in PostgreSQL, periodically compacting them into a snapshot.
4. Participants can select a language; a room WebSocket event persists and synchronizes the shared language.
5. When the editor is ready, a participant can run its current code through the HTTP API.

### Collaborate on the whiteboard

1. A participant switches from Code to Whiteboard.
2. Excalidraw changes update per-element records and embedded image files in the Yjs `whiteboard-elements` and `whiteboard-files` maps.
3. Other clients observe document changes and update their canvas.
4. A participant can export the current whiteboard as a PNG file.

### Generate a question and review a solution

1. A participant requests a new question.
2. The frontend calls `GET /api/chat/question`.
3. The returned question is broadcast to the room using `QUESTION_CHANGE`.
4. Participants work on the question in the shared editor.
5. On submission, the frontend sends the question description and current shared editor text to `POST /api/chat/answer`.
6. The AI response is shown in a feedback modal and broadcast using `SOLUTION_REVIEW`.

## 7. HTTP API contract

All backend API routes are mounted beneath the `/api` prefix except the LiveKit route.

### `GET /api/test`

Simple connectivity check. Returns a JSON message.

### `POST /api/code/run`

Request:

```json
{
  "language": "javascript",
  "code": "console.log('Hello')"
}
```

Supported `language` values: `javascript`, `python`, `java`, `cpp`.

Successful HTTP response shape:

```json
{
  "success": true,
  "output": "Hello"
}
```

Invalid language/code or code longer than 50,000 characters returns HTTP 400. A runtime that cannot be started returns HTTP 503. Program execution errors are represented in the output and success flag.

Implementation details:

- Code is written to a generated temporary directory.
- Java is compiled with `javac` and then run with `java Main`.
- C++ is compiled with `g++` and then the resulting binary is run.
- Each compile/run process step has a five-second timeout.
- The temporary directory is removed in a `finally` block.

**Security limitation:** This process execution is not a hardened sandbox. A production implementation should use strong isolation, resource limits, restricted filesystem/network access, and operational monitoring before accepting untrusted code.

### Problem library endpoints

- `GET /api/problems` accepts optional `search`, `difficulty`, and `topic` filters and returns public problem fields.
- `GET /api/problems/:id` returns one problem, including examples and hints.
- `GET /api/problems/random` accepts optional difficulty/topic filters and returns one public problem.
- `POST /api/problems/generate` accepts optional difficulty/topic preferences, asks Gemini for a problem matching the stored schema, and persists the generated content.
- `POST /api/problems/:id/submit` validates the problem ID, language, and code size. It currently returns HTTP 503 because no isolated sandbox is configured; it does not execute submitted code.

Problem retrieval routes do not query or serialize test cases. The database stores sample and hidden cases in a separate table; only the backend submission path may use them once an isolated sandbox is configured.

### `GET /api/chat/question`

Returns `{ "success": true, "data": question }`, where `question` has this shape:

```json
{
  "title": "Example",
  "description": "Problem statement",
  "difficulty": "Easy",
  "exampleInputFirst": "input 1",
  "exampleOutputFirst": "output 1",
  "exampleInputSecond": "input 2",
  "exampleOutputSecond": "output 2",
  "constraints": ["constraint"]
}
```

Gemini is configured to return JSON matching this schema. If question generation fails, the backend attempts a built-in fallback question.

### `POST /api/chat/answer`

Request:

```json
{
  "question": "Problem statement",
  "solution": "function solution() {}"
}
```

Response shape:

```json
{
  "success": true,
  "data": {
    "title": "Feedback title",
    "description": "Feedback summary",
    "analysis": "Solution analysis",
    "improvements": "Suggested improvements"
  }
}
```

The AI is prompted to assess correctness, explain improvements, and suggest alternative or optimized approaches. The response is educational feedback, not an automated judge or guaranteed correctness proof.

### `POST /api/rooms`

Creates a room protected by a random invite capability and returns its `roomId`,
`inviteToken`, and `hostToken` once. The backend stores only hashes of the invite
and host tokens. The host token is private to the creator and must not be shared.

### `POST /livekit/getToken` (`GET` remains for legacy clients)

The request includes `roomName`, `userName`, `participantId`, and the applicable
`inviteToken` and `hostToken`. Access is verified before a LiveKit token is issued.
The LiveKit JWT is configured with a ten-minute time-to-live.

## 8. Room access and WebSocket contracts

Rooms created through `POST /api/rooms` require their current invite link. Room
IDs entered directly remain supported for existing and legacy rooms. Invite
tokens can be rotated by the host; active participants remain connected, while
new joins and reconnects using the previous link are rejected.

The host capability is independent of the invite link and is stored by the
creator's browser. There are no user accounts. Kicked participants are blocked
by their current participant ID; because participant IDs are temporary and
there is no authentication, this is a lightweight removal control rather than
identity-based moderation.

### Room WebSocket

The frontend connects to the backend WebSocket path for the room ID. Messages are JSON objects with a `type` property.

| Message | Direction | Purpose / relevant fields |
|---|---|---|
| `JOIN_ROOM` | Client → server | `roomId`, stable `participantId`, `displayName`, and invite/host capabilities when applicable (`userName` remains accepted for legacy clients) |
| `SET_ROOM_LOCK` | Client → server | Host-only `isLocked` setting; blocks new participants while allowing known reconnects |
| `REGENERATE_INVITE` | Client → server | Host-only rotation of the invite capability |
| `KICK_PARTICIPANT` | Client → server | Host-only removal of a participant ID |
| `QUESTION_SYNC_REQUEST` | Client → server | Requests current question state |
| `LEAVE_ROOM` | Client → server | Leaves the room |
| `QUESTION_CHANGE` | Client → server | `question` and optional `problemId`; updates and broadcasts the selected problem |
| `LANGUAGE_CHANGE` | Client → server | `language`; updates and broadcasts selected language |
| `SOLUTION_REVIEW` | Client → server | `solution`; broadcasts AI feedback |
| `CODE_CHANGE` | Client → server | `codeChange`; legacy room-state handling exists in backend |
| `USER_LIST` | Server → client | Current `users` array |
| `ROOM_STATE_SYNC` | Server → client | Current participants, language, question, selected problem ID, and lock state |
| `ROOM_CONTROL_STATE` / `ROOM_LOCK_STATE` | Server → client | Host capability and current room lock state |
| `ROOM_INVITE_REGENERATED` | Server → host clients | New invite token, delivered only to host connections |
| `PARTICIPANT_DISCONNECTED` / `PARTICIPANT_RECONNECTED` | Server → client | Presence transition during the reconnect grace period |
| `ROOM_CAPACITY_REACHED` / `CONNECTION_ERROR` | Server → client | Explicit join or protocol failure |
| `USER_JOINED` | Server → client | `userName` of a newly joined participant |
| `USER_LEFT` | Server → client | `userName` of a participant who left |
| `QUESTION_UPDATE` | Server → client | Current `question`, `problemId`, or `null` |
| `LANGUAGE_UPDATE` | Server → client | Selected `language` |
| `CODE_UPDATE` | Server → client | Legacy in-memory code state |

The editor synchronization path is Yjs, not the legacy `CODE_CHANGE`/`CODE_UPDATE` path. Durable room settings and content are stored separately from temporary participant presence. Legacy rooms remain joinable by room ID; newly created secure rooms require an invite link.

### Yjs WebSocket

The room page connects through `y-websocket` using the document name `yjs-{roomId}`. The backend recognizes paths beginning with `yjs-` and forwards the connection to `@y/websocket-server`.

Yjs shared values and persistence used by the frontend/backend:

- `monaco`: editor source text.
- `whiteboard-elements`: a Yjs map of individually serialized Excalidraw elements with their display order.
- `whiteboard-files`: a Yjs map of Excalidraw binary files serialized with their image data.
- `whiteboard` (legacy): an existing JSON scene is read and migrated to `whiteboard-elements`.

The backend stores Yjs changes in append-only update rows and periodically compacts stored updates into a document snapshot. A reconnect loads the latest snapshot and updates before opening synchronization to clients.

## 9. State and persistence model

PostgreSQL stores the problem library and permanent room/document state through Prisma. Participant presence remains temporary and is not restored after a backend restart.

| State | Current location | Persistence |
|---|---|---|
| Participant IDs, display names, and connection status | Backend room object | While connected or within reconnect grace |
| Selected language | Room row plus in-memory room cache | Durable in PostgreSQL |
| Current coding question and selected problem ID | Room row plus in-memory room cache | Durable in PostgreSQL |
| Workspace settings | Room row plus browser cache | Durable in PostgreSQL; browser cache is fallback |
| Legacy room code | Room row | Durable in PostgreSQL |
| Problem metadata, examples, constraints, and hints | PostgreSQL via Prisma | Durable |
| Sample and hidden problem test cases | PostgreSQL via Prisma | Durable; not returned by problem retrieval endpoints |
| Editor text | Yjs document | Durable snapshots and updates in PostgreSQL |
| Whiteboard elements and files | Yjs document | Durable snapshots and updates in PostgreSQL |
| Timer and editor statistics | Browser component state | Browser session only |
| Media streams | LiveKit/client session | Managed by LiveKit connection |

Empty room entries are removed from the in-memory cache after the configured idle timeout; their PostgreSQL room and Yjs data remain. Active participant presence and live broadcasts are process-local, so run one backend instance unless cross-instance fan-out is added.

## 10. Configuration and environment

Docker Compose expects environment files at `backend/.env` and `frontend/.env`. Create these locally and do not commit secrets.

Expected server-side integration variables:

- `GEMINI_API_KEY` — Google GenAI credentials.
- `LIVEKIT_API_KEY` — LiveKit server API key.
- `LIVEKIT_API_SECRET` — LiveKit server API secret.
- `DATABASE_URL` — PostgreSQL connection string. Docker Compose sets the backend URL for the local `db` service.
- `POSTGRES_USER`, `POSTGRES_PASSWORD`, `POSTGRES_DB` — optional Compose database settings; replace the local development defaults for deployed environments.
- `ROOM_MAX_PARTICIPANTS`, `ROOM_IDLE_TIMEOUT_MS`, `ROOM_RECONNECT_GRACE_PERIOD_MS` — room capacity and lifecycle limits.
- `WS_HEARTBEAT_INTERVAL_MS`, `WS_MAX_MESSAGE_SIZE`, `WS_MESSAGES_PER_MINUTE`, `WS_CONNECTIONS_PER_MINUTE` — WebSocket liveness and resource limits.
- `WS_ALLOWED_ORIGINS` — comma-separated browser origins allowed to connect. An empty value disables origin filtering; origin filtering is not room authentication.

Frontend URL variables used by the code:

- `NEXT_PUBLIC_API_URL` — optional base URL used for HTTP and derived WebSocket URLs.
- `NEXT_PUBLIC_ENVIRONMENT` — selects local-development URLs when set to `DEVELOPMENT`.
- `NEXT_PUBLIC_LIVEKIT_URL` — LiveKit WebSocket URL.

The frontend environment example currently documents `NEXT_PUBLIC_ENVIRONMENT` and `NEXT_PUBLIC_LIVEKIT_URL`. The API helper also has local and hosted URL fallbacks. For a fresh deployment, explicitly configure the appropriate URLs rather than relying on a developer's or previous deployment's fallback values.

## 11. Deployment model

`docker-compose.yml` defines:

- **db** — PostgreSQL with a named data volume.
- **backend** — built from `backend/Dockerfile`, exposed on port 8080.
- **frontend** — built from `frontend/Dockerfile`, exposed on port 3000 and dependent on the backend.
- **https** — Caddy 2 Alpine, exposed on ports 80 and 443.

The services share a Docker bridge network. Caddy forwards:

- `/api/*` and `/livekit/*` to the backend.
- WebSocket upgrade traffic to the backend.
- Other requests to the frontend.

The current Caddy configuration contains deployment-specific host/TLS settings. Replace those with values appropriate to the target environment and domain. The local Caddy `tls internal` setting uses an internal certificate authority; public deployments should configure certificates and DNS appropriately.

Run one backend replica: room manager state and Yjs documents are not distributed or persisted. Origin allowlisting does not authenticate users or make room IDs access-controlled.

The backend applies Prisma migrations and seeds the initial problem library on startup. Its image installs Python 3, g++, and OpenJDK 17 for the existing code-execution endpoint. The frontend Docker image builds the Next.js application and starts the production server.

## 12. Non-functional requirements and quality goals

These are recommended requirements to verify, not performance results already measured:

- **Usability:** Room entry and core collaboration controls should be understandable without special training.
- **Responsiveness:** The room adapts its resizable workspace for desktop and provides panel tabs on narrower viewports.
- **Collaboration consistency:** Concurrent edits should converge through Yjs synchronization.
- **Availability:** The application should report API, WebSocket, media, or AI service failures rather than silently presenting them as success.
- **Privacy:** Do not log or publish API keys, LiveKit secrets, or participant code unnecessarily.
- **Maintainability:** Keep API request/response types and WebSocket message contracts documented and aligned between client and server.
- **Execution safety:** Isolate submitted code before exposing the service to untrusted users.

No measured latency, scalability target, uptime guarantee, or security certification is provided by the current project.

## 13. Testing and acceptance criteria

These are recommended checks. Mark each result only after executing the test.

1. A room name with at least two non-space characters navigates to the matching room.
2. A blank username cannot join.
3. Two clients in the same room see participant joins, reconnecting state, and leaves after grace expires.
4. A reconnect within the grace period restores the same participant identity and room state; an older socket cannot disconnect the replacement.
5. Editor changes made by either client appear in the other client through Yjs.
6. Concurrent edits to different whiteboard elements converge across clients; PNG export downloads an image.
7. Language selection changes are reflected in the other participant's UI.
8. The backend returns output for small valid programs in all four supported languages when runtimes are installed.
9. Invalid language and oversized code produce a client error response.
10. A coding question can be requested; fallback behavior is exercised when Gemini is unavailable.
11. Submitting a solution displays structured feedback and broadcasts it to the room.
12. Problem search, filters, details, and random selection return valid public problem data without hidden tests.
13. Problem selection, previous/next navigation, and room synchronization select the same problem for room participants.
14. Problem submission validates inputs and reports that it is unavailable until an isolated sandbox is configured.
15. LiveKit token generation fails clearly when credentials are missing and succeeds when valid configuration is supplied; reconnects preserve participant identity.
16. Docker Compose starts PostgreSQL and the application services, applies migrations, and routes frontend, HTTP API, and WebSocket requests.
17. Workspace presets, panel visibility, editor preferences, and theme persist across reloads; panel tabs and resizing remain usable at narrow viewport widths.

Backend retrieval/submission, room lifecycle, and WebSocket synchronization tests run with `npm --prefix backend test`; frontend previous/next navigation tests run with `npm --prefix frontend test`.

## 14. Limitations and future extensions

Recommended future work, separate from the current baseline:

- Add accounts, authentication, authorization, and room access controls.
- Add database-backed room/session metadata and optional persistent Yjs storage.
- Add shared room and Yjs state storage before deploying multiple backend instances.
- Implement server-authoritative shared timer state.
- Implement the currently inactive Copy, Reset, and Settings controls.
- Add screen sharing if required.
- Configure an isolated code-execution sandbox before enabling problem submissions or accepting untrusted code.
- Improve observability, deployment configuration, and health checks.
- Add accessibility review, responsive-layout testing, and clear connection/reconnection states.

## 15. Source files for implementation reference

- `README.md` — short overview and screenshots.
- `frontend/app/page.tsx` — landing page and room-name validation.
- `frontend/app/problems/page.tsx` — problem search and filtering.
- `frontend/app/room/[id]/page.tsx` — room orchestration and user-facing workflow.
- `frontend/components/Livekit.tsx` — media UI and LiveKit connection.
- `frontend/components/Whiteboard.tsx` — Excalidraw and Yjs whiteboard synchronization.
- `frontend/components/submissionModal.tsx` — AI feedback UI.
- `frontend/lib/api.ts` — API and WebSocket URL selection.
- `backend/src/http/routes/api.ts` — code execution and Gemini routes.
- `backend/src/http/routes/problems.ts` — problem-library API.
- `backend/prisma/schema.prisma` — persistent problem and test-case schema.
- `backend/src/http/routes/livekit.ts` — LiveKit token generation.
- `backend/src/ws/socket.ts` — room and Yjs WebSocket behavior.
- `backend/src/types/room.ts` — in-memory room type.
- `backend/src/utils/broadCast.ts` — room event broadcasting.
- `docker-compose.yml`, `Caddyfile`, and each service's `Dockerfile` — deployment.

## 16. Prompt for an AI coding assistant

Use this specification as the source of truth when recreating or extending Pair Programmer. First inspect the existing repository and identify which requirements are already implemented. Preserve the documented API and WebSocket contracts unless a deliberate migration is requested. Do not invent a database, authentication system, persistent storage, security guarantees, or completed UI controls that are not described here. Keep secrets in environment variables, never hard-code credentials, and document any new configuration. Treat code execution as untrusted input and do not expose it publicly without proper isolation. Implement changes in small, coherent steps, add focused tests for new behavior, run the relevant checks, and report any incomplete requirements or environment-dependent integrations explicitly.
