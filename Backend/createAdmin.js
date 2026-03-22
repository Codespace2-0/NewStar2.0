import mongoose from "mongoose";
import Admin from "./models/admin.js"; // Adjust the path to your model
import dotenv from "dotenv";

dotenv.config();

const createAdmin = async () => {
  try {
    // Connect to your MongoDB
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected to MongoDB...");

    // Check if admin already exists
    const existingAdmin = await Admin.findOne({
      adminemail: "adminUmar@newstar.com",
    });
    if (existingAdmin) {
      console.log("Admin already exists!");
      process.exit();
    }

    // Create Admin Object
    const newAdmin = new Admin({
      adminname: "Super Admin",
      adminemail: "adminUmar@newstar.com",
      adminpassword: "Umar1234", // Plain password, will be hashed by pre-save hook
      adminaddress: "Main Office, Colombo",
      adminphone: "0112345678",
      role: "admin", // This is the crucial part!
    });

    await newAdmin.save();

    process.exit();
  } catch (error) {
    console.error("Error creating admin:", error);
    process.exit(1);
  }
};

createAdmin();
