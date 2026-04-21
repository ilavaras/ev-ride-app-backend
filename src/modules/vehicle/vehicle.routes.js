import express from "express";
import { pool } from "../../config/db.js";

const router = express.Router();

// Get nearby vehicles
router.get("/", async (req, res) => {
  const { lat, lng } = req.query;

  const result = await pool.query("SELECT * FROM vehicles");

  res.json(result.rows);
});

export default router;