import Employee from "../models/Employee.js";
import bcrypt from "bcryptjs";
import { v2 as cloudinary } from "cloudinary";
import { sendWhatsappMessage } from "../utils/whatsappMessage.js";
import { sendEmployeeAccountEmail } from "../utils/mailer.js";

// Create Employee
export const addEmployee = async (req, res) => {
  try {

    console.log(req.body);
    console.log(req.file);
    const { empName, empEmail, empPassword, role, phone, address } = req.body;
    
    if (!empName || !empEmail || !empPassword || !role) {
      return res.status(400).json({ message: "All required fields must be filled." });
    }
    
    const existingEmployee = await Employee.findOne({ empEmail });
    if (existingEmployee) {
      return res.status(400).json({ message: "Employee already exists." });
    }

    let imageUrl = "";
    if (req.file) {
      try {
        const result = await cloudinary.uploader.upload(req.file.path);
        imageUrl = result.secure_url;
      } catch (uploadError) {
        console.error("Cloudinary Upload Error:", uploadError);
        return res.status(500).json({ error: "Failed to upload image" });
      }
    }
    
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(empPassword, salt);
    
  
    const newEmployee = new Employee({
      empName,
      empEmail,
      empPassword: hashedPassword,
      role,
      phone,
      address,
      image:imageUrl
    });
    
    await newEmployee.save();

    //Send WhatsApp message
    await sendWhatsappMessage(
      phone,
      `Hello ${empName}, your Employee account has been created.\n\nEmail: ${empEmail}\nPassword: ${empPassword} \n \n please don't share the Credentials with anyone or lose this`
    );

    await sendEmployeeAccountEmail({ empName, empEmail, empPassword });

    res.status(201).json({ message: "Employee added successfully." });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get All Employees
export const getAllEmployees = async (req, res) => {
  try {
    const employees = await Employee.find();
    res.status(200).json(employees);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get Single Employee
export const getEmployeeById = async (req, res) => {
  try {
    const employee = await Employee.findById(req.params.id);
    if (!employee) return res.status(404).json({ message: "Employee not found." });
    res.status(200).json(employee);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update Employee
export const updateEmployee = async (req, res) => {
  try {
    const { empName, empEmail, empPassword, role, phone, address } = req.body;
    
    if (empPassword) {
      const salt = await bcrypt.genSalt(10);
      updatedFields.empPassword = await bcrypt.hash(empPassword, salt);
    }
    
    let imageUrl = "";
    if (req.file) {
      try {
        const result = await cloudinary.uploader.upload(req.file.path);
        imageUrl = result.secure_url;
      } catch (uploadError) {
        console.error("Cloudinary Upload Error:", uploadError);
        return res.status(500).json({ error: "Failed to upload image" });
      }
    }else if(req.body.image){
      imageUrl = req.body.image;
    }

    let updatedFields = { empName, empEmail, role, phone, address,image:imageUrl };

    const updatedEmployee = await Employee.findByIdAndUpdate(req.params.id, updatedFields, { new: true });
    if (!updatedEmployee) return res.status(404).json({ message: "Employee not found." });
    res.status(200).json({ message: "Employee updated successfully.", updatedEmployee });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete Employee
export const deleteEmployee = async (req, res) => {
  try {
    const employee = await Employee.findByIdAndDelete(req.params.id);
    if (!employee) return res.status(404).json({ message: "Employee not found." });
    res.status(200).json({ message: "Employee deleted successfully." });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
