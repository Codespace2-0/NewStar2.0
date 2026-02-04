import mongoose from "mongoose";

const Supplier = new mongoose.Schema(
  {
    supplierName: { type: String, required: true },
    supplierEmail: { type: String, required: true, unique: true }, // Ensuring consistency
    supplierNumber: { type: String, required: true },
    supplierAddress: { type: String, required: true },
    supplierType:{type:String,required: true},
    image: { type: String, required: false }, // Single image URL
    dateSupplied: { type: Date, default: Date.now }
  },
  { timestamps: true }
);

export default mongoose.model("Supplier", Supplier);
