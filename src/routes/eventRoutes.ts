import { Router } from "express";
import {
  createEvent,
  getEvents,
  availability,
  purchase
} from "../controllers/eventController";

const router = Router();

router.post("/events", createEvent);
router.get("/events", getEvents);
router.get("/events/:id/availability", availability);
router.post("/events/:id/purchase", purchase);

export default router;
