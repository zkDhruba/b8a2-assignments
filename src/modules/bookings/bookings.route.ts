import { Router } from "express";
import { bookingsController } from "./bookings.controller";
import auth from "../../middleware/auth";
import { USER_ROLE } from "../../types";

const router = Router();

router.post(
  "/",
  auth(USER_ROLE.attendee, USER_ROLE.organizer),
  bookingsController.createBooking,
);

router.get(
  "/",
  auth(USER_ROLE.attendee, USER_ROLE.organizer),
  bookingsController.getAllBookings,
);

export const bookingRoute = router;
