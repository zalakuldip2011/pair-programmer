import { Router, Request, Response } from "express";
import { RoomRepository } from "../../rooms/RoomRepository";

const roomsRouter = Router();
const roomRepository = new RoomRepository();
const createWindows = new Map<string, { count: number; resetAt: number }>();
const maxCreationsPerMinute = 10;

roomsRouter.post("/", async (req: Request, res: Response) => {
  const ipAddress = req.ip ?? req.socket.remoteAddress ?? "unknown";
  const now = Date.now();
  let window = createWindows.get(ipAddress);
  if (!window || window.resetAt <= now) {
    if (createWindows.size >= 10_000) {
      for (const [address, candidate] of createWindows) {
        if (candidate.resetAt <= now) createWindows.delete(address);
      }
    }
    if (createWindows.size >= 10_000) {
      res.status(429).json({ error: "Room creation is temporarily unavailable." });
      return;
    }
    window = { count: 0, resetAt: now + 60_000 };
    createWindows.set(ipAddress, window);
  }
  window.count += 1;
  if (window.count > maxCreationsPerMinute) {
    res.status(429).json({ error: "Too many rooms created. Try again shortly." });
    return;
  }

  try {
    const credentials = await roomRepository.createSecureRoom();
    res.setHeader("Cache-Control", "no-store");
    res.status(201).json(credentials);
  } catch (error) {
    console.error("Could not create secure room:", error);
    res.status(500).json({ error: "Could not create room." });
  }
});

export default roomsRouter;
