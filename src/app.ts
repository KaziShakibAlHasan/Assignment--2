import type { Application } from "express";
import { authRouter } from "./modules/auth/auth.route";
import { eventRoute } from "./modules/event/event.route";
import globalErrorHandler from "./middleware/error.middleware";
import { bookingRoute } from "./modules/booking/booking.route";
const express = require('express');
const app: Application = express();
app.use(express.json());
// app.use(express.text())
app.use(express.urlencoded({extended: true}))
app.use("/api/v1/auth", authRouter);
app.use('/api/v1/events', eventRoute);
app.use("/api/v1/bookings", bookingRoute )
app.use(globalErrorHandler);
export default app;