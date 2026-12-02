import express, { type Application } from "express";
import { authRoute } from "./modules/auth/auth.route";
import globalErrorHandler from "./middleware/error.middleware";
import { eventsRoute } from "./modules/events/events.route";
import { bookingRoute } from "./modules/bookings/bookings.route";

const app: Application = express();

app.use(express.json());
app.use(express.text());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.send("Hellow World");
});

app.use("/api/v1/auth", authRoute);
app.use("/api/v1/events", eventsRoute);
app.use("/api/v1/bookings", bookingRoute);

app.use(globalErrorHandler);

export default app;
