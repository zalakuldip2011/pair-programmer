const dotenv = require("dotenv");

dotenv.config();

if (!process.env.DATABASE_URL?.trim()) {
  console.error(
    "DATABASE_URL is missing. Set it in backend/.env using backend/.env.example. When using Docker Compose, start the backend through Compose so it receives the database service URL."
  );
  process.exit(1);
}
