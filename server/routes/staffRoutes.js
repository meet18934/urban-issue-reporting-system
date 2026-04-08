import express from "express";
import { protect, staffOnly } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/staff-data", protect, staffOnly, (req, res) => {
  res.json({ message: "Welcome Staff" });
});