import mongoose from "mongoose";

const inventorySchema = new mongoose.Schema({
  product: { type: mongoose.Schema.Types.ObjectId, ref: "Product", required: true, unique: true },
  stockLevel: { type: Number, required: true },
  managedBy: [{ type: mongoose.Schema.Types.ObjectId, ref: "Employee" }]
}, { timestamps: true });

export default mongoose.model("Inventory", inventorySchema);
