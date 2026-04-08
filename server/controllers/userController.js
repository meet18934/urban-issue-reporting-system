/* eslint-disable no-unused-vars */
import bcrypt from "bcryptjs";
import User from "../models/User.js";

// ➕ Add Staff (Admin)
// import bcrypt from "bcryptjs";
// import User from "../models/User.js";

export const addStaff = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // ✅ Check fields
    if (!name || !email || !password) {
      return res.status(400).json({ message: "All fields required" });
    }

    // ✅ Check if already exists
    const existing = await User.findOne({ email });
    if (existing) {
      return res.status(400).json({ message: "Staff already exists" });
    }

    // 🔐 HASH PASSWORD
    const hashedPassword = await bcrypt.hash(password, 10);

    // ✅ Create staff
    const staff = await User.create({
      name,
      email,
      password: hashedPassword, // 🔥 IMPORTANT
      role: "staff",
    });

    res.status(201).json(staff);

  } catch (err) {
    console.log("ERROR:", err.message);
    res.status(500).json({ message: err.message });
  }
};

export const getAllStaff = async (req, res) => {
  try {
    const staff = await User.find({ role: "staff" }).select("name email");
    res.json(staff);
  } catch (err) {
    res.status(500).json({ message: "Error fetching staff" });
  }
};

export const deleteStaff = async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    res.json({ message: "Staff deleted" });
  } catch (err) {
    res.status(500).json({ message: "Error deleting staff" });
  }
};

export const updateStaff = async (req, res) => {
  try {
    const { name, email } = req.body;

    const updated = await User.findByIdAndUpdate(
      req.params.id,
      { name, email },
      { new: true }
    );

    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: "Error updating staff" });
  }
};