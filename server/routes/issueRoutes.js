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


// GET all issues (Admin)
// router.get("/all", async (req, res) => {
//   try {
//     const issues = await Issue.find().sort({ createdAt: -1 });
//     res.json(issues);
//   } catch (error) {
//     res.status(500).json({ message: "Error fetching issues" });
//   }
// });

// Assign issue
// router.put("/assign/:id", async (req, res) => {
//   const { staffName } = req.body;

//   try {
//     const updatedIssue = await Issue.findByIdAndUpdate(
//       req.params.id,
//       {
//         assignedTo: staffName,
//         status: "Assigned",
//       },
//       { new: true }
//     );

//     res.json(updatedIssue);
//   } catch (error) {
//     res.status(500).json({ message: "Error assigning issue" });
//   }
// });

// router.put("/status/:id", async (req, res) => {
//   const { status } = req.body;

//   try {
//     const updated = await Issue.findByIdAndUpdate(
//       req.params.id,
//       { status },
//       { new: true }
//     );

//     res.json(updated);
//   } catch (err) {
//     res.status(500).json({ message: "Error updating status" });
//   }
// });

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