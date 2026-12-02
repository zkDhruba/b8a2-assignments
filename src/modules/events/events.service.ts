import { pool } from "../../config/db";
import AppError from "../../utils/appError";

const createEventsIntoDB = async (payload: any) => {
  const { title, description, category, date, location, total_seats, price } =
    payload.body;
  const organizer_id = payload.user.id;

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

const getAllEventsFromDB = async () => {
  const events = await pool.query(`
    SELECT * FROM events
    `);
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
    throw new AppError("Event not found", 404);
  }

  return result;
};

const updateUserOnDB = async (payload: any, user: any) => {
  const data = payload;
  console.log(payload, user);
  return data;
};
export const eventsService = {
  createEventsIntoDB,
  getAllEventsFromDB,
  getSingleEventFromDB,
  updateUserOnDB,
};
