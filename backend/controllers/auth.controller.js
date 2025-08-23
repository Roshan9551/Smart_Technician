import bcryptjs from "bcryptjs";
import crypto from "crypto";
import dotenv from "dotenv";
import { Technician } from '../models/technician.model.js';
import { Customer } from '../models/customer.model.js';
import { Admin } from '../models/admin.model.js';

const generateVerificationCode = () => {
    return Math.floor(100000 + Math.random() * 900000).toString();
};


// universal signup for all users
export const signup = async (req, res) => {
    const { userType, email, password, name, phone, role, skills } = req.body;
    
    try {
        // Validate userType
        if (!userType || !['technician', 'customer', 'admin'].includes(userType)) {
            return res.status(400).json({ 
                message: "Valid userType is required (technician, customer, or admin)" 
            });
        }

        // Common validation
        if (!email || !password) {
            return res.status(400).json({ message: "Email and password are required" });
        }

        let Model, userData, existingUser;

        // Handle different user types
        switch (userType) {
            case 'technician':
                if (!name || !phone) {
                    return res.status(400).json({ 
                        message: "Name and phone are required for technicians" 
                    });
                }
                
                Model = Technician;
                existingUser = await Technician.findOne({ 
                    $or: [{ email }, { phone }] 
                });
                
                if (existingUser) {
                    return res.status(400).json({ 
                        message: existingUser.email === email ? "Email already exists" : "Phone already exists" 
                    });
                }
                
                userData = {
                    email,
                    password,
                    name,
                    phone,
                    skills: skills || [],
                    verificationToken: generateVerificationCode()
                };
                break;

            case 'customer':
                if (!name || !phone) {
                    return res.status(400).json({ 
                        message: "Name and phone are required for customers" 
                    });
                }
                
                Model = Customer;
                existingUser = await Customer.findOne({ email });
                
                if (existingUser) {
                    return res.status(400).json({ message: "Customer already exists" });
                }
                
                userData = {
                    email,
                    password,
                    name,
                    phone
                };
                break;

            case 'admin':
                Model = Admin;
                existingUser = await Admin.findOne({ email });
                
                if (existingUser) {
                    return res.status(400).json({ message: "Admin already exists" });
                }
                
                userData = {
                    email,
                    password,
                    role: role || 'manager' // Default to manager if not specified
                };
                break;

            default:
                return res.status(400).json({ message: "Invalid user type" });
        }

        // Create new user
        const newUser = await Model.create(userData);
        
        // Remove password from response
        const { password: _, ...userResponse } = newUser.toObject();

        res.status(201).json({
            message: `${userType.charAt(0).toUpperCase() + userType.slice(1)} registered successfully`,
            user: userResponse,
            userType: userType
        });

    } catch (error) {
        console.error("Signup error:", error);
        
        // Handle mongoose validation errors
        if (error.name === 'ValidationError') {
            const errors = Object.values(error.errors).map(err => err.message);
            return res.status(400).json({ 
                message: "Validation error", 
                errors 
            });
        }
        
        // Handle duplicate key errors
        if (error.code === 11000) {
            const field = Object.keys(error.keyPattern)[0];
            return res.status(400).json({ 
                message: `${field} already exists` 
            });
        }
        
        res.status(500).json({ 
            message: "Internal server error", 
            error: error.message 
        });
    }
};

export const login = async (req, res) => {
      res.send("Login Page");
};

export const logout = async (req, res) => {
      res.send("Logout Page");
};
