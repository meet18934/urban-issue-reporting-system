/* eslint-disable no-unused-vars */
import Issue from "../models/Issue.js";


// 🟢 Create Issue (Citizen)
export const createIssue = async (req, res) => {
  try {

    const { title, description, category, ward, location } = req.body;

    if (!title || !category || !ward || !location || !description) {
      return res.status(400).json({ message: "All fields required" });
    }

    // const title = req.body?.title;
    // const description = req.body?.description;
    // const category = req.body?.category;
    // const ward = req.body?.ward;
    // const location = req.body?.location;

    // const image = req.file ? req.file.path : cloudinary://244662217633476:9SCRW9bBlMF8TK2n1tD0z1L4Fvg@dot43aoxw; // ✅ Cloudinary URL
    // # CLOUDINARY_URL=cloudinary://<your_api_key>:<your_api_secret>@dot43aoxw
    // const image = req.file ? req.file.path : "";
    const issue = await Issue.create({
      title,
      description,
      category,
      ward,
      location,
      createdBy: req.user.id,
    });

    res.status(201).json(issue);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// 🔵 Get My Issues (Citizen)
export const getMyIssues = async (req, res) => {
  try {
    const issues = await Issue.find({ createdBy: req.user.id });
    res.json(issues);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// 🔴 Get All Issues (Admin)
export const getAllIssues = async (req, res) => {
  try {
    const issues = await Issue.find()
      // .populate("createdBy", "email")
      // .populate("assignedTo", "email");

    res.json(issues);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// 🟡 Assign Issue (Admin)
export const assignIssue = async (req, res) => {
  try {
    const { staffEmail } = req.body;

    const issue = await Issue.findByIdAndUpdate(
      req.params.id,
      { assignedTo: staffEmail, status: "In Progress" },
      { new: true }
    );

    res.json(issue);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// 🟣 Update Status (Staff)
export const updateStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const issue = await Issue.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    res.json(issue);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getCitizenStats = async (req, res) => {
  try {
    const userEmail = req.user.email;

    const total = await Issue.countDocuments({ createdBy: userEmail });

    const pending = await Issue.countDocuments({
      createdBy: userEmail,
      status: "Pending",
    });

    const inProgress = await Issue.countDocuments({
      createdBy: userEmail,
      status: "In Progress",
    });

    const resolved = await Issue.countDocuments({
      createdBy: userEmail,
      status: "Resolved",
    });

    res.json({ total, pending, inProgress, resolved });

  } catch (err) {
    res.status(500).json({ message: "Error fetching stats" });
  }
};

export const getDashboardStats = async (req, res) => {
  try {
    const total = await Issue.countDocuments();

    const pending = await Issue.countDocuments({ status: "Pending" });

    const inProgress = await Issue.countDocuments({
      status: "In Progress",
    });

    const resolved = await Issue.countDocuments({
      status: "Resolved",
    });

    res.json({
      total,
      pending,
      inProgress,
      resolved,
    });

  } catch (err) {
    res.status(500).json({ message: "Error fetching stats" });
  }
};

export const getStaffStats = async (req, res) => {
  try {
    const staffEmail = req.user.email;

    const assigned = await Issue.countDocuments({
      assignedTo: staffEmail,
    });

    const resolved = await Issue.countDocuments({
      assignedTo: staffEmail,
      status: "Resolved",
    });

    res.json({ assigned, resolved });

  } catch (err) {
    res.status(500).json({ message: "Error fetching stats" });
  }
};