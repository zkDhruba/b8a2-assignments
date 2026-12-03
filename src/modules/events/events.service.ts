import { pool } from "../../config/db";
import type { IRequestedUser } from "../../interfaces";
import AppError from "../../utils/appError";
import type { IBookings } from "../bookings/bookings.interface";
import type { IEvent } from "./events.interface";

const createEventsIntoDB = async (payload: any) => {
  const { title, description, category, date, location, total_seats, price } =
    payload.body;
  const organizer_id = payload.user.id;

  const errors = [];

  if (!title) {
    errors.push({
      field: "title",
      message: "Title is required",
    });
  }

  if (!description) {
    errors.push({
      field: "description",
      message: "Description is required",
    });
  }

  if (!category) {
    errors.push({
      field: "category",
      message: "Category is required",
    });
  }

  if (!date) {
    errors.push({
      field: "date",
      message: "Date is required",
    });
  }

  if (!location) {
    errors.push({
      field: "location",
      message: "Location is required",
    });
  }

  if (!total_seats) {
    errors.push({
      field: "total_seats",
      message: "Total seats is required",
    });
  }

  if (!price) {
    errors.push({
      field: "price",
      message: "Price is required",
    });
  }

  if (errors.length > 0) {
    throw new AppError("Validation failure", 400, errors);
  }

  const event = await pool.query(
    `
        INSERT INTO events (title, description, category, date, location, total_seats, available_seats, price, organizer_id) VALUES ($1, $2, $3, $4, $5, $6, $6, $7, $8) RETURNING *
        `,
    [
      title,
      description,
      category,
      date,
      location,
      total_seats,
      price,
      organizer_id,
    ],
  );

  return event.rows[0];
};

const getAllEventsFromDB = async (search?: string) => {
  const events = await pool.query(
    `
    SELECT *
    FROM events
    WHERE
      ($1::TEXT IS NULL
        OR title ILIKE $1
        OR description ILIKE $1)
    ORDER BY created_at DESC
    `,
    [search ? `%${search}%` : null],
  );

  return events;
};

const getSingleEventFromDB = async (id: string) => {
  const result = await pool.query(
    `
      SELECT 
        e.id,
        e.title,
        e.description,
        e.category,
        e.date,
        e.location,
        e.total_seats,
        e.available_seats,
        e.price,
        e.organizer_id,
        json_build_object(
          'id', u.id,
          'name', u.name,
          'email', u.email
        ) AS organizer,
        e.created_at,
        e.updated_at
      FROM events e
      LEFT JOIN users u ON e.organizer_id = u.id
      WHERE e.id = $1
    `,
    [id],
  );

  if (result.rowCount === 0) {
    throw new AppError("event not found", 404);
  }

  return result;
};

const updateEventOnDB = async (
  payload: Partial<IEvent>,
  user: any,
  id: string,
) => {
  if (!payload || Object.keys(payload).length === 0) {
    throw new AppError("empty body", 400);
  }

  const { title, description, category, date, location, total_seats, price } =
    payload;

  const orgID = user.id;
  const event = await pool.query(
    `
    SELECT * FROM events WHERE id=$1
    `,
    [id],
  );

  if (event.rowCount === 0) {
    throw new AppError("event not found", 404);
  }

  if (event.rows[0].organizer_id != orgID) {
    throw new AppError("not the owner", 403);
  }

  const bookingTickets = await pool.query(
    `
    SELECT * FROM bookings
    WHERE event_id=$1 AND status=$2
    `,
    [id, "confirmed"],
  );

  const soldTickets: number = bookingTickets.rows.reduce(
    (sum, booking) => sum + Number(booking.tickets_booked),
    0,
  );

  if (total_seats && total_seats - soldTickets < 0) {
    throw new AppError("total_seats below tickets sold", 400);
  }

  const result = await pool.query(
    `
    UPDATE events
    SET
    title = COALESCE($1, title),
    description = COALESCE($2, description),
    category = COALESCE($3, category),
    date = COALESCE($4, date),
    location = COALESCE($5, location),
    total_seats = COALESCE($6, total_seats),
    price = COALESCE($7, price),

    updated_at = NOW()
    WHERE id = $8 AND organizer_id=$9 RETURNING *
    `,
    [
      title ?? null,
      description ?? null,
      category ?? null,
      date ?? null,
      location ?? null,
      total_seats ?? null,
      price ?? null,
      id,
      orgID,
    ],
  );
  return result;
};

const deleteEventFromDB = async (id: string, userInfo: IRequestedUser) => {
  const event = await pool.query(
    `
    SELECT * FROM events
    WHERE id=$1
    `,
    [id],
  );

  // If event does not exists
  if (event.rowCount === 0) {
    throw new AppError("event not found", 404);
  }

  // If the event has any confirmed booking
  const bookings = await pool.query(
    `
    SELECT * FROM bookings
    WHERE event_id=$1
    `,
    [id],
  );

  const isDeletable = bookings.rows.every(
    (booking: IBookings) => booking.status === "cancelled",
  );
  if (!isDeletable) {
    throw new AppError("event has confirmed bookings", 400);
  }

  // If it's not the creator of the event
  if (userInfo.id != event.rows[0].organizer_id) {
    throw new AppError("not the owner", 403);
  }

  const result = await pool.query(
    `
    DELETE FROM events
    WHERE id=$1
    `,
    [id],
  );
  return result;
};

export const eventsService = {
  createEventsIntoDB,
  getAllEventsFromDB,
  getSingleEventFromDB,
  updateEventOnDB,
  deleteEventFromDB,
};
