import mongoose from "mongoose";

const orderSchema2 = new mongoose.Schema({
  firstname: { type:String, required: true },
  lastname: { type:String, required: true },
  orderemail: { type:String, required: true },
  orderaddress: { type:String, required: true },
  orderphone: { type:Number, required: true },
  totalPrice: { type: Number, required: true },
  date: { type: Date, default: Date.now },
  paymenttype:{type:String ,default:"Cash"},
  status: { type: String, enum: ["Pending", "Shipped", "Delivered", "Cancelled"], default: "Pending" },
}, { timestamps: true });

export default mongoose.model("Order", orderSchema2);