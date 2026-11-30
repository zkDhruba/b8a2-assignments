import { pool } from "../../config/db";
import bcrypt from "bcryptjs";

const userSignUpIntoDB = async (payload: any) => {
  const { name, email, password, role } = payload;

  const user = await pool.query(
    `
    SELECT * FROM users WHERE email=$1
    `,
    [email],
  );

  if (user.rowCount !== 0) {
    throw new Error("A user with same email exist!");
  }

  const hashPass = await bcrypt.hash(password, 10);

  const result = await pool.query(
    `
    INSERT INTO users (name, email, password, role) VALUES
    ($1, $2, $3, COALESCE($4, 'attendee')) RETURNING *
    `,
    [name, email, hashPass, role],
  );

  delete result.rows[0].password;

  return result;
};

export const authService = { userSignUpIntoDB };
