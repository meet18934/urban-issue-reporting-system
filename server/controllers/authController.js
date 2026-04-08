
import User from "../models/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

// REGISTER
export const registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);

    // Check if user exists
    const userExists = await User.findOne({ email });

    if (userExists) {
      return res.status(400).json({ message: "User already exists" });
    }

    // Create user
    const user = await User.create({
      name,
      email,
      // password,
      password: hashedPassword,


    });

    res.status(201).json({
      message: "User registered successfully",
      user,
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// LOGIN
export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Check user exists
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(400).json({ message: "User not found" });
    }

    // Check password
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    // res.status(200).json({
    //   message: "Login successful",
    //   user,
    // });

    // Generate JWT
    const token = jwt.sign(
      { id: user._id,email:user.email, role: user.role }, // ✅ include role
      // eslint-disable-next-line no-undef
      process.env.JWT_SECRET,           // ✅ FIXED
      { expiresIn: "7d" }
    );

    res.status(200).json({
      message: "Login successful",
      token,
      role: user.role,
      email: user.email,
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// export const addStaff = async (req, res) => {
//   try {
//     const { email, password } = req.body;

//     const existing = await User.findOne({ email });
//     if (existing) {
//       return res.status(400).json({ message: "Staff already exists" });
//     }

//     const staff = await User.create({
//       email,
//       password,
//       role: "staff",
//     });

//     res.status(201).json(staff);
//   } catch (err) {
//     res.status(500).json({ message: "Error creating staff" });
//   }
// };