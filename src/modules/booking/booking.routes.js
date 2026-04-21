import express from "express";
import { pool } from "../../config/db.js";
import { v4 as uuidv4 } from "uuid";

const router = express.Router();

// Start ride
router.post("/start", async (req, res) => {
  const { userId, vehicleId } = req.body;

  const bookingId = uuidv4();

  await pool.query(
    `INSERT INTO bookings(id, user_id, vehicle_id, status)
     VALUES($1, $2, $3, 'ONGOING')`,
    [bookingId, userId, vehicleId]
  );

  res.json({ bookingId });
});

// End ride
router.post("/end", async (req, res) => {
  const { bookingId } = req.body;

  await pool.query(
    `UPDATE bookings SET status='COMPLETED', end_time=NOW()
     WHERE id=$1`,
    [bookingId]
  );

  res.json({ message: "Ride ended" });
});

export default router;