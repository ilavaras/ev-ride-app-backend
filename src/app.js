import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import authRoutes from "./modules/auth/auth.routes.js";
import vehicleRoutes from "./modules/vehicle/vehicle.routes.js";
import bookingRoutes from "./modules/booking/booking.routes.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.use("/auth", authRoutes);
app.use("/vehicles", vehicleRoutes);
app.use("/booking", bookingRoutes);

app.listen(5000, () => console.log("Server running on port 5000"));