import type { JwtPayload } from "jsonwebtoken";
import { pool } from "../../config/db";
import type { IRequestedUser } from "../../interfaces";
import AppError from "../../utils/appError";
import { userInfo } from "node:os";

const insertBookingIntoDB = async (payload: any, userInfo: IRequestedUser) => {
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

const getAllBookingsFromDB = async (userInfo: IRequestedUser) => {
  const result = await pool.query(
    `
    SELECT
      b.id,
      json_build_object(
       'id', e.id,
        'title', e.title,
        'date', e.date,
        'location', e.location
      ) AS event,
       b.tickets_booked,
       b.total_price,
       b.status,
       b.created_at
     FROM bookings b
     LEFT JOIN events e ON b.event_id = e.id
     WHERE attendee_id=$1
    `,
    [userInfo.id],
  );

  return result;
};

const makeStatusCancelOnDB = async (id: string, userInfo: IRequestedUser) => {
  const booking = await pool.query(
    `
    SELECT * FROM bookings
    WHERE id=$1
    `,
    [id],
  );

  if (booking.rowCount === 0) {
    throw new AppError("Booking not found", 404);
  }

  if (booking.rows[0].attendee_id != userInfo.id) {
    throw new AppError("Booking belongs to another user", 403);
  }

  if (booking.rows[0].status === "cancelled") {
    throw new AppError("Already cancelled", 409);
  }

  // If event date already passed
  const event = await pool.query(
    `
    SELECT * FROM events
    WHERE id=$1
    `,
    [booking.rows[0].event_id],
  );

  const eventDate = new Date(event.rows[0].date);
  if (new Date() > eventDate) {
    throw new AppError("Invalid id / event already passed", 400);
  }

  const cancelBooking = await pool.query(
    `
    UPDATE bookings
    SET status = $1
    WHERE id = $2
      AND attendee_id = $3
      AND status = 'confirmed'
    RETURNING *
  `,
    ["cancelled", id, userInfo.id],
  );

  return cancelBooking;
};

export const bookingsService = {
  insertBookingIntoDB,
  getAllBookingsFromDB,
  makeStatusCancelOnDB,
};
