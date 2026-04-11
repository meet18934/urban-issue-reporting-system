/* eslint-disable no-unused-vars */
import express from "express";
import {
  createIssue,
  getMyIssues,
  getAllIssues,
  assignIssue,
  updateStatus,
  getDashboardStats,
  getCitizenStats,
  getStaffStats
} from "../controllers/issueController.js";
import Issue from "../models/Issue.js";
// import upload from "../middleware/upload.js";


import { protect, adminOnly, staffOnly } from "../middleware/authMiddleware.js";

const router = express.Router();

// Citizen
router.post("/", protect, createIssue);
router.get("/my", protect, getMyIssues);
router.get("/citizen-stats", protect, getCitizenStats);
// router.post("/", protect, upload.single("image"), createIssue);
// router.post("/", upload.single("image"), protect, createIssue);

// Admin
// router.get("/", protect, adminOnly, getAllIssues);
router.get("/all", protect, adminOnly, getAllIssues);
router.put("/assign/:id", protect, adminOnly, assignIssue);
router.get("/stats", protect, adminOnly, getDashboardStats);

// Staff
router.put("/status/:id", protect,  updateStatus);
router.get("/staff-stats", protect, staffOnly, getStaffStats);




router.get("/my-assigned", protect, staffOnly, async (req, res) => {
  try {
    const issues = await Issue.find({
      assignedTo: req.user.email,
    });

    res.json(issues);
  } catch (err) {
    res.status(500).json({ message: "Error fetching assigned issues" });
  }
});

export default router;