import mongoose from "mongoose";

const adminSchema = new mongoose.Schema(
  {
    adminname: { type: String, required: true },
    adminemail: { type: String, required: true, unique: true, lowercase: true },
    adminpassword: { type: String, required: true },
    adminaddress: { type: String, required: true },
    adminphone: { type: String, required: true },
    role: { type: String, enum: ["admin", "employee"], default: "employee" },
    admindateJoined: { type: Date, default: Date.now },
  },
  { timestamps: true },
);

export default mongoose.model("Admin", adminSchema);
