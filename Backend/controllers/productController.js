import { v2 as cloudinary } from "cloudinary";
import productModel from "../models/Product.js";

// function for add product
const addProduct = async (req, res) => {
  try {
    const {
      name,
      description,
      price,
      category,
      subCategory,
      sizes,
      bestseller,
      productId,
    } = req.body;

    const image1 = req.files.image1 && req.files.image1[0];
    const image2 = req.files.image2 && req.files.image2[0];
    const image3 = req.files.image3 && req.files.image3[0];
    const image4 = req.files.image4 && req.files.image4[0];

    const images = [image1, image2, image3, image4].filter(
      (item) => item !== undefined
    );

    let imagesUrl = await Promise.all(
      images.map(async (item) => {
        let result = await cloudinary.uploader.upload(item.path, {
          resource_type: "image",
        });
        return result.secure_url;
      })
    );

    const productData = {
      name,
      description,
      category,
      price: Number(price),
      subCategory,
      bestseller: bestseller === "true" ? true : false,
      sizes: JSON.parse(sizes),
      image: imagesUrl,
      date: Date.now(),
    };

    if (productId) {
      // If productId is provided, update the existing product
      const existingProduct = await productModel.findById(productId);
      if (!existingProduct) {
        return res.json({ success: false, message: "Product not found" });
      }

      // Update the existing product with new data
      Object.assign(existingProduct, productData);

      await existingProduct.save();
      res.json({ success: true, message: "Product updated" });
    } else {
      // If productId is not provided, create a new product
      const product = new productModel(productData);
      await product.save();
      res.json({ success: true, message: "Product added" });
    }
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

// function for list product
const listProducts = async (req, res) => {
  try {
    const products = await productModel.find({});
    res.json({ success: true, products });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

// function for removing product
const removeProduct = async (req, res) => {
  try {
    await productModel.findByIdAndDelete(req.body.id);
    res.json({ success: true, message: "Product Removed" });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

// function for single product info
const singleProduct = async (req, res) => {
  try {
    const { productId } = req.body;
    const product = await productModel.findById(productId);
    res.json({ success: true, product });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

// GET /api/products/random-set
export const getRandomTopAndBottomWear = async (req, res) => {
  try {
    // Find all products in the topwear subcategory
    const topwearProducts = await productModel.find({
      category: { $regex: '^men|boy$', $options: 'i' },
      subCategory: { $regex: '^topwear$', $options: 'i' }
    });
    
    const bottomwearProducts = await productModel.find({
      category: { $regex: '^men|boy$', $options: 'i' },
      subCategory: { $regex: '^bottomwear$', $options: 'i' }
    });
    

    // Check if any topwear products were found
    if (!topwearProducts.length||!bottomwearProducts) {
      return res.status(404).json({
        error: 'Could not find any topwear or bottomwear products'
      });
    }

    // Get a random product from the topwear products list
    const randomTopwear = topwearProducts[Math.floor(Math.random() * topwearProducts.length)];
    const randomBottomwear = bottomwearProducts[Math.floor(Math.random() * bottomwearProducts.length)];

    // Send the random topwear product as the response
    res.json({ topwear: randomTopwear,bottomwear:randomBottomwear });
    console.log(randomTopwear.name); // Log the name of the selected product
    console.log(randomBottomwear.name);
  } catch (err) {
    // Handle any errors and return a server error response
    console.error('Error fetching random product:', err.message);
    res.status(500).json({ error: 'Server error' });
  }
};



export { listProducts, addProduct, removeProduct, singleProduct };
