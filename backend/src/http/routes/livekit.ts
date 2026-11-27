import express, { Request, Response } from 'express';
import { AccessToken } from 'livekit-server-sdk';
import { getActiveRoomManager } from "../../rooms/RoomManager";
import { RoomRepository } from "../../rooms/RoomRepository";

const liveKitRouter = express.Router()
const roomRepository = new RoomRepository();

const createToken = async (
  roomName: string,
  participantId: string,
  participantName: string
) => {
  const apiKey = process.env.LIVEKIT_API_KEY;
  const apiSecret = process.env.LIVEKIT_API_SECRET;

  if (!apiKey || !apiSecret || apiKey === "livekit_api_key" || apiSecret === "livekit_api_secret") {
    throw new Error("LiveKit credentials are not configured");
  }

  // If this room doesn't exist, it'll be automatically created when the first
  // participant joins
  // Identifier to be used for participant.
  // It's available as LocalParticipant.identity with livekit-client SDK

  const at = new AccessToken(process.env.LIVEKIT_API_KEY, process.env.LIVEKIT_API_SECRET, {
    identity: participantId,
    name: participantName,
    // Token to expire after 10 minutes
    ttl: '10m',
  });
  at.addGrant({ roomJoin: true, room: roomName });

  return await at.toJwt();
};


async function issueLiveKitToken(req: Request, res: Response) {
  const rawCredentials: unknown =
    req.method === "POST" ? req.body : req.query;
  if (
    typeof rawCredentials !== "object" ||
    rawCredentials === null ||
    Array.isArray(rawCredentials)
  ) {
    res.status(400).json({ message: "Room credentials are required." });
    return;
  }
  const credentials = rawCredentials as Record<string, unknown>;
  const roomName = credentials.roomName;
  const userName = credentials.userName;
  const participantId = credentials.participantId;
  const inviteToken = credentials.inviteToken;
  const hostToken = credentials.hostToken;
  if (
    typeof roomName !== "string" ||
    roomName.trim().length < 2 ||
    roomName.length > 100 ||
    /\s/.test(roomName) ||
    typeof userName !== "string" ||
    userName.trim().length < 1 ||
    userName.length > 32 ||
    typeof participantId !== "string" ||
    !/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(
      participantId
    ) ||
    (inviteToken !== undefined &&
      (typeof inviteToken !== "string" || inviteToken.length > 200)) ||
    (hostToken !== undefined &&
      (typeof hostToken !== "string" || hostToken.length > 200))
  ) {
    res.status(400).json({ message: "Valid room, username, and participant ID are required." });
    return;
  }

  let access;
  try {
    access = await roomRepository.checkAccess(
      roomName,
      inviteToken,
      hostToken,
      participantId
    );
  } catch (error) {
    console.error("Could not verify room access for LiveKit:", error);
    res.status(503).json({ message: "Room access could not be verified." });
    return;
  }
  const manager = getActiveRoomManager();
  if (
    !access.allowed ||
    access.isBanned ||
    (access.isLocked &&
      !access.isHost &&
      !manager?.isKnownParticipant(roomName, participantId))
  ) {
    res.status(403).json({ message: "You cannot join this room." });
    return;
  }

  try {
    const token = await createToken(roomName, participantId, userName.trim());
    res.setHeader("Cache-Control", "no-store");
    res.status(200).json({ token });
  } catch (error) {
    console.error("Error creating LiveKit token:", error);
    res.status(503).json({ message: "LiveKit is not configured on the server." });
  }
}

liveKitRouter.get('/getToken', issueLiveKitToken);
liveKitRouter.post('/getToken', issueLiveKitToken);

export default liveKitRouter;