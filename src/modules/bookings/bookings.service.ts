import type { JwtPayload } from "jsonwebtoken";
import { pool } from "../../config/db";
import type { IRequestedUser } from "../../interfaces";
import AppError from "../../utils/appError";

const insertBookingIntoDB = async (payload: any, userInfo: any) => {
  const { event_id, tickets_booked } = payload;

  const errors = [];

  if (!event_id) {
    errors.push({
      field: "event_id",
      message: "Event ID is required",
    });
  }

  if (!tickets_booked) {
    errors.push({
      field: "tickets_booked",
      message: "Must be at least 1",
    });
  } else if (!Number.isInteger(tickets_booked) || tickets_booked < 1) {
    errors.push({
      field: "tickets_booked",
      message: "Must be at least 1",
    });
  }

  if (errors.length > 0) {
    throw new AppError("Validation failure", 400, errors);
  }

  const event = await pool.query(
    `
    SELECT * FROM events WHERE id=$1
    `,
    [event_id],
  );

  //   If event not found
  if (event.rowCount === 0) {
    throw new AppError("Event not found", 404);
  }

  //   If event organizer wants to book their own event
  if (event.rows[0].organizer_id == userInfo.id) {
    throw new AppError("Organizer booking own event", 403);
  }

  //   If the event date is already passed
  const eventDate = new Date(event.rows[0].date);
  const currentDate = new Date();

  if (currentDate > eventDate) {
    throw new AppError("Event already passed", 400);
  }

  //   If not sufficient available seat
  if (event.rows[0].available_seats < tickets_booked) {
    throw new AppError("Insufficient seats", 400);
  }

  //   Calculating total price
  const total_price = event.rows[0].price * tickets_booked;

  //   Decrease the available seats by tickets booked
  await pool.query(
    `
    UPDATE events
    SET available_seats = available_seats - $1
    WHERE id=$2
    `,
    [tickets_booked, event_id],
  );

  const result = await pool.query(
    `
          INSERT INTO bookings ( attendee_id, event_id, tickets_booked, total_price ) VALUES ($1, $2, $3, $4) RETURNING *
          `,
    [userInfo.id, event_id, tickets_booked, total_price],
  );

  return result;
};

export const bookingsService = {
  insertBookingIntoDB,
};
