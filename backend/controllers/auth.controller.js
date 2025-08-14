import { Technician } from "../models/technician.model.js";
import { Customer } from "../models/customer.model.js";
import { Admin } from "../models/admin.model.js";
import { generateTokenAndSetCookie } from "../utils/generateTokenAndSetCookie.js";

// Technician Signup
export const signupTechnician = async (req, res) => {
  const { name, email, phone, password, skills } = req.body;
  try {
    if (!name || !email || !phone || !password || !skills) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const exists = await Technician.findOne({ email });
    if (exists)
      return res.status(400).json({ message: "Technician already exists" });

    const verificationToken = Math.floor(Math.random() * 1000000).toString();

    const newTechnician = await Technician.create({
      name,
      email,
      phone,
      password,
      skills,
      verificationToken,
      verificationTokenExpire: Date.now() + 24 * 60 * 60 * 1000,
    });

    generateTokenAndSetCookie(res, newTechnician._id);

    res.status(201).json({
      message: "Technician registered successfully",
      technician: newTechnician,
    });
  } catch (err) {
    res.status(500).json({ message: "Error signing up technician" });
  }
};

// Customer Signup
export const signupCustomer = async (req, res) => {
  const { name, email, phone, password } = req.body;
  try {
    if (!name || !email || !phone || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const exists = await Customer.findOne({ email });
    if (exists)
      return res.status(400).json({ message: "Customer already exists" });

    const newCustomer = await Customer.create({
      name,
      email,
      phone,
      password,
    });

    generateTokenAndSetCookie(res, newCustomer._id);

    res.status(201).json({
      message: "Customer registered successfully",
      customer: newCustomer,
    });
  } catch (err) {
    res.status(500).json({ message: "Error signing up customer" });
  }
};

// Admin Signup
export const signupAdmin = async (req, res) => {
  const { email, password, role } = req.body;
  try {
    if (!email || !password) {
      return res
        .status(400)
        .json({ message: "Email and password are required" });
    }

    const exists = await Admin.findOne({ email });
    if (exists)
      return res.status(400).json({ message: "Admin already exists" });

    const newAdmin = await Admin.create({
      email,
      password,
      role: role || "manager",
    });

    generateTokenAndSetCookie(res, newAdmin._id);

    res.status(201).json({
      message: "Admin registered successfully",
      admin: newAdmin,
    });
  } catch (err) {
    res.status(500).json({ message: "Error signing up admin" });
  }
};

export const login = async (req, res) => {
  res.send("Login Page");
};

export const logout = async (req, res) => {
  res.send("Logout Page");
};
