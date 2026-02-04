import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import cors from 'cors';
import morgan from 'morgan';
import cookieParser from 'cookie-parser';
import connectDB from './config/db.js';
import userRoutes from './routes/userRoutes.js';
import productRouter from './routes/productRoute.js'
import supplierRouter from './routes/supplierRouter.js'
import connectCloudinary from './config/cloudinary.js'
import employeeRouter from './routes/employeeRoute.js';
import supplierRoutes from "./routes/supplierRouter.js";
import shopReviewRoute from "./routes/shopReviewRoute.js";
import cartRoute from "./routes/cartRoute.js";
import orderRoute from "./routes/orderRoute.js";
import productReviewRoute from "./routes/ProductReviewRoute.js";
import dashboardRoutes from "./routes/dashboardRoutes.js";
import todoRoutes from './routes/todoRoutes.js';

// Load environment variables
dotenv.config();


// Connect to MongoDB
connectDB();

// Connect to Cloudinary
connectCloudinary()

const app = express();

// Middleware
app.use(express.json());
app.use(cors());

app.use(morgan('dev'));
app.use(cookieParser());

// MongoDB connection
mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
    .then(() => console.log('MongoDB connected'))
    .catch((error) => console.log(error));

// Default route
app.use('/api/users', userRoutes);

// Admin route
app.use('/api/product',productRouter);
app.use('/api/supplier',supplierRouter);
app.use('/api/employees',employeeRouter);
app.use("/api/suppliers", supplierRoutes);
app.use("/api/reviews", shopReviewRoute);
app.use("/api/orders", orderRoute);
app.use("/api/cart", cartRoute);
app.use("/api/productreviews",productReviewRoute);
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/todos',todoRoutes)

//start server or Port
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
