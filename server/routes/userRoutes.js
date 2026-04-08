import express from "express";
import { addStaff, getAllStaff, deleteStaff, updateStaff } from "../controllers/userController.js";
import { protect, adminOnly } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/add-staff", protect, adminOnly, addStaff);
router.get("/staff", protect, adminOnly, getAllStaff); 
router.delete("/staff/:id", protect, adminOnly, deleteStaff);
router.put("/staff/:id", protect, adminOnly, updateStaff);

export default router;