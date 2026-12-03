import { Router } from "express";
import { eventsController } from "./events.controller";
import auth from "../../middleware/auth";
import { USER_ROLE } from "../../types";

const router = Router();

router.post("/", auth(USER_ROLE.organizer), eventsController.createEvent);
router.get("/", eventsController.getAllEvents);
router.get("/:id", eventsController.getSingleEventById);
router.patch("/:id", auth(USER_ROLE.organizer), eventsController.updateEvent);
router.delete("/:id", auth(USER_ROLE.organizer), eventsController.deleteEvent);

export const eventsRoute = router;
