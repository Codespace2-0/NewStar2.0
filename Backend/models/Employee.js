import mongoose from "mongoose";

const employeeSchema = new mongoose.Schema(
  {
    empName: { type: String, required: true },
    empEmail: { type: String, required: true, unique: true },
    empPassword: { type: String, required: true },
    role: { type: String, enum: ["Admin", "Manager", "Staff"], required: true },
    image: { type: String, required: false },
    phone: { type: String },
    address: { type: String },
  },
  { timestamps: true },
);

const Employee =
  mongoose.models.Employee || mongoose.model("Employee", employeeSchema);

export default Employee;
