import User from "../models/User.js";
import Admin from "../models/admin.js";
import Employee from "../models/Employee.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const createAuthToken = (payload) => {
  if (!process.env.JWT_SECRET) {
    throw new Error("JWT_SECRET is not configured");
  }

  return jwt.sign(payload, process.env.JWT_SECRET);
};

// Register user function
export const registerUser = async (req, res) => {
  const { name, email, password, address, phone } = req.body;

  try {
    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    // Create a new user
    const newUser = new User({
      name,
      email,
      password,
      address,
      phone,
    });

    // Save the new user to the database
    await newUser.save();

    // Return success response
    res.status(201).json({
      message: "User registered successfully",
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

export const loginUser = async (req, res) => {
  const email = req.body.email?.trim().toLowerCase();
  const password = req.body.password;

  try {
    if (!email || !password) {
      return res
        .status(400)
        .json({ message: "Email and password are required" });
    }

    // 1. Check Customer Model
    const user = await User.findOne({ email });
    if (user) {
      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch)
        return res.status(400).json({ message: "Invalid credentials" });
      const token = createAuthToken({ id: user._id, role: "user" });
      const safeUser = user.toObject();
      delete safeUser.password;

      return res
        .status(200)
        .json({ success: true, token, role: "user", user: safeUser });
    }

    // 2. Check Admin Model
    const admin = await Admin.findOne({ adminemail: email });
    if (admin) {
      const isHashedPassword = admin.adminpassword?.startsWith("$2");
      const isMatch = isHashedPassword
        ? await bcrypt.compare(password, admin.adminpassword)
        : password === admin.adminpassword;

      if (!isMatch)
        return res.status(400).json({ message: "Invalid credentials" });
      const token = createAuthToken({ id: admin._id, role: "admin" });
      const safeAdmin = admin.toObject();
      delete safeAdmin.adminpassword;

      return res
        .status(200)
        .json({ success: true, token, role: "admin", user: safeAdmin });
    }

    // 3. Check Employee Model
    const employee = await Employee.findOne({ empEmail: email });
    if (employee) {
      if (!employee.empPassword) {
        return res.status(400).json({ message: "Invalid credentials" });
      }

      const isMatch = await bcrypt.compare(password, employee.empPassword);
      if (!isMatch)
        return res.status(400).json({ message: "Invalid credentials" });
      const token = createAuthToken({ id: employee._id, role: "employee" });
      const safeEmployee = employee.toObject();
      delete safeEmployee.empPassword;

      return res
        .status(200)
        .json({ success: true, token, role: "employee", user: safeEmployee });
    }

    return res.status(404).json({ message: "Account not found" });
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({ message: error.message });
  }
};

export const getActiveUser = async (req, res) => {
  try {
    if (!req.user) {
      return res.status(401).json({ message: "Unauthorized access" });
    }

    res.status(200).json(req.user);
  } catch (error) {
    console.error("Error fetching active user:", error);
    res.status(500).json({ message: "Server error" });
  }
};

export const getUser = async (req, res) => {
  try {
    let user = await User.find().select("-password");
    res.status(200).json(user);
  } catch (error) {
    console.error("Error fetching user:", error);
    res.status(500).json({ message: "Server error" });
  }
};

export const deleteUser = async (req, res) => {
  const { id } = req.params;
  try {
    const user = await User.findById(id);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    await User.findByIdAndDelete(id);
    res.status(200).json({ message: "User deleted successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

export const updateUser = async (req, res) => {
  try {
    const { name, email, address, phone } = req.body;
    const userId = req.params.id;

    const updatedUser = await User.findByIdAndUpdate(
      userId,
      { name, email, address, phone },
      { new: true },
    );

    if (!updatedUser) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json(updatedUser);
  } catch (error) {
    console.error("Update Error:", error);
    res.status(500).json({ message: "Server error" });
  }
};
