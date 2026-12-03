import { pool } from "../../config/db";
import bcrypt from "bcryptjs";
import AppError from "../../utils/appError";
import jwt, { type JwtPayload, type SignOptions } from "jsonwebtoken";
import config from "../../config";

type Role = "attendee" | "organizer";

const userSignUpIntoDB = async (payload: any) => {
  const { name, email, password, role } = payload;

  const errors = [];

  if (!name) {
    errors.push({
      field: "name",
      message: "Name is required",
    });
  }

  if (!email) {
    errors.push({
      field: "email",
      message: "Email is required",
    });
  }

  if (!password) {
    errors.push({
      field: "password",
      message: "Password is required",
    });
  }

  const allowedRoles = ["attendee", "organizer"];

  if (role && !allowedRoles.includes(role)) {
    errors.push({
      field: "role",
      message: "Role must be either attendee or organizer",
    });
  }

  if (errors.length > 0) {
    throw new AppError("Validation failure", 400, errors);
  }

  const user = await pool.query(
    `
    SELECT * FROM users WHERE email=$1
    `,
    [email],
  );

  if (user.rowCount !== 0) {
    throw new AppError("email already registered", 409);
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

const userLoginToDB = async (payload: { email: string; password: string }) => {
  const { email, password } = payload;

  if (!email) {
    throw new AppError("invalid email or password", 401);
  }

  if (!password) {
    throw new AppError("invalid email or password", 401);
  }

  const user = await pool.query(
    `
    SELECT * FROM users WHERE email=$1
    `,
    [email],
  );

  if (user.rowCount === 0) {
    throw new AppError("Invalid email or password", 401);
  }

  const matchPassword = await bcrypt.compare(password, user.rows[0].password);

  if (!matchPassword) {
    throw new AppError("Invalid email or password", 401);
  }

  const jwtPayload: JwtPayload = {
    id: user.rows[0].id,
    role: user.rows[0].role,
  };

  const expiresIn = config.jwt_expires_in;

  if (!expiresIn) {
    throw new AppError("Expiration is missing from config", 401);
  }

  const token = jwt.sign(jwtPayload, config.jwt_secret, {
    expiresIn: expiresIn,
  });

  delete user.rows[0].password;
  delete user.rows[0].created_at;
  delete user.rows[0].updated_at;
  return { token, user: user.rows[0] };
};

export const authService = { userSignUpIntoDB, userLoginToDB };
