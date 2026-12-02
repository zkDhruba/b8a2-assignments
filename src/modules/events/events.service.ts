import { pool } from "../../config/db";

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

const getAllUsersFromDB = async () => {
  const users = await pool.query(`
    SELECT * FROM events
    `);
  return users;
};

export const eventsService = {
  createEventsIntoDB,
  getAllUsersFromDB,
};
