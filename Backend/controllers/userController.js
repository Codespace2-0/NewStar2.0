import User from '../models/User.js';
import Admin from '../models/admin.js';
import bcrypt from 'bcryptjs';
import jwt from "jsonwebtoken";

// Register user function
export const registerUser = async (req, res) => {
    const { name, email, password, address, phone } = req.body;

    try {
        // Check if user already exists
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: 'User already exists' });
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
            message: 'User registered successfully',
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

// login user function
export const loginUser = async (req, res) => {
    const { email, password } = req.body;

    try {
        // Check if user exists
        const user = await User.findOne({email});
        const user2= await Admin.findOne({adminemail:email});        
        if (user) {
            const isMatch = await bcrypt.compare(password, user.password);
            if (!isMatch) {
                return res.status(400).json({ message: 'Invalid credentials for user' });
            }

            
            // Generate JWT token
            const token = jwt.sign({ id: user._id },process.env.JWT_SECRET, { expiresIn: '1h' });
            res.status(200).json({ message: 'Login successful', token, user });
        }
        else if(user2){
            const token2 = jwt.sign({ id: user2._id },process.env.JWT_SECRET, { expiresIn: '1h' });
            res.status(200).json({ message: 'Login successful', token2, user2 });
        }
        else{
            return res.status(400).json({ message: 'Invalid credentials for anyone' });
        }
        
        
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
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
        { new: true }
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