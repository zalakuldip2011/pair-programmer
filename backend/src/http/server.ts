import express from "express";
import apiRouter from "./routes/api";
import problemsRouter from "./routes/problems";
import cors from "cors";
import liveKitRouter from "./routes/livekit";
import roomsRouter from "./routes/rooms";
const app = express();

app.use(express.json());
app.use(cors());
app.use("/api", apiRouter);
app.use("/api/rooms", roomsRouter);
app.use("/api/problems", problemsRouter);
app.use("/livekit",liveKitRouter);
export default app;
