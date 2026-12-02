import { Router } from "express";
import { eventsController } from "./events.controller";
import auth from "../../middleware/auth";
import { USER_ROLE } from "../../types";

const router = Router();

router.post("/", auth(USER_ROLE.organizer), eventsController.createEvent);
router.get("/", eventsController.getAllEvents);
router.get("/:id", eventsController.getSingleEventById);

export const eventsRoute = router;
