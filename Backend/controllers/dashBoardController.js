import productModel from "../models/Product.js";
import User from '../models/User.js';

export const getDashboardSummary = async (req, res) => {
  try {
    const todayStart = new Date();
    todayStart.setHours(0, 0, 0, 0);

    const todayEnd = new Date();
    todayEnd.setHours(23, 59, 59, 999);

    const yesterdayStart = new Date(todayStart);
    yesterdayStart.setDate(yesterdayStart.getDate() - 1);

    const yesterdayEnd = new Date(todayEnd);
    yesterdayEnd.setDate(yesterdayEnd.getDate() - 1);

    const productsToday = await productModel.countDocuments({
      createdAt: { $gte: todayStart, $lte: todayEnd },
    });

    const usersToday = await User.countDocuments({
      createdAt: { $gte: todayStart, $lte: todayEnd },
    });

    const productsYesterday = await productModel.countDocuments({
      createdAt: { $gte: yesterdayStart, $lte: yesterdayEnd },
    });

    const usersYesterday = await User.countDocuments({
      createdAt: { $gte: yesterdayStart, $lte: yesterdayEnd },
    });

    res.json({
      productsToday,
      usersToday,
      productsYesterday,
      usersYesterday,
    });
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error });
  }
};
