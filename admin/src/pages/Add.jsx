import React, { useEffect, useState } from "react";
import { assets } from "../assets/assets";
import axios from "axios";
import { backendUrl } from "../App";
import { toast } from "react-toastify";
import { useLocation } from "react-router-dom";
import { convertUrlsToFiles } from "../utils/utils";

const Add = ({ token }) => {
  const [image1, setImage1] = useState(false);
  const [image2, setImage2] = useState(false);
  const [image3, setImage3] = useState(false);
  const [image4, setImage4] = useState(false);

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("Men");
  const [subCategory, setSubCategory] = useState("Topwear");
  const [bestseller, setBestseller] = useState(false);
  const [sizes, setSizes] = useState([]);

  // --- New States ---
  const [stock, setStock] = useState("");
  const [supplier, setSupplier] = useState("");
  const [suppliersList, setSuppliersList] = useState([]);

  const brandBlue = "#003366";
  const location = useLocation();
  const id = location.state?.id;

  // Fetch Suppliers List
  useEffect(() => {
    const fetchSuppliers = async () => {
      try {
        const response = await axios.get(backendUrl + "/api/supplier/all", {
          headers: { token },
        });
        if (response.data.success) {
          setSuppliersList(response.data.suppliers);
        }
      } catch (error) {
        toast.error("Could not load suppliers");
      }
    }; // Fixed brace here
    fetchSuppliers();
  }, [token]);

  useEffect(() => {
    if (id) fetchProduct(id);
  }, [id]);

  const fetchProduct = async (id) => {
    try {
      const response = await axios.post(backendUrl + "/api/product/single", {
        productId: id,
      });
      if (response.data.success) {
        const product = response.data.product;
        setName(product.name);
        setDescription(product.description);
        setPrice(product.price);
        setCategory(product.category);
        setSubCategory(product.subCategory);
        setBestseller(product.bestseller);
        setSizes(product.sizes);
        setStock(product.stock); // Load existing stock
        setSupplier(product.supplier); // Load existing supplier ID

        const convertedImageUrls = await convertUrlsToFiles(product.image);
        if (convertedImageUrls.length > 0) {
          setImage1(convertedImageUrls[0]);
          setImage2(convertedImageUrls[1]);
          setImage3(convertedImageUrls[2]);
          setImage4(convertedImageUrls[3]);
        }
      }
    } catch (error) {
      toast.error("Failed to load product details");
    }
  };

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    try {
      const formData = new FormData();
      if (id) formData.append("productId", id);

      formData.append("name", name);
      formData.append("description", description);
      formData.append("price", price);
      formData.append("category", category);
      formData.append("subCategory", subCategory);
      formData.append("bestseller", bestseller);
      formData.append("sizes", JSON.stringify(sizes));

      // --- Append New Fields ---
      formData.append("stock", stock);
      formData.append("supplier", supplier);

      image1 && formData.append("image1", image1);
      image2 && formData.append("image2", image2);
      image3 && formData.append("image3", image3);
      image4 && formData.append("image4", image4);

      const response = await axios.post(
        backendUrl + "/api/product/add",
        formData,
        { headers: { token } },
      );

      if (response.data.success) {
        toast.success(response.data.message);
        // Reset fields
        setName("");
        setDescription("");
        setImage1(false);
        setImage2(false);
        setImage3(false);
        setImage4(false);
        setPrice("");
        setStock("");
        setSupplier("");
        setSizes([]);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <form
      onSubmit={onSubmitHandler}
      className="flex flex-col items-start w-full gap-8 max-w-4xl"
    >
      {/* --- Image Upload Section --- */}
      <div className="w-full">
        <p
          className="text-xs font-bold tracking-widest uppercase mb-4"
          style={{ color: brandBlue }}
        >
          Upload Imagery
        </p>
        <div className="flex gap-4">
          {[image1, image2, image3, image4].map((img, index) => {
            const setters = [setImage1, setImage2, setImage3, setImage4];
            return (
              <label
                key={index}
                htmlFor={`image${index + 1}`}
                className="cursor-pointer"
              >
                <div
                  className={`w-24 h-28 border-2 border-dashed flex items-center justify-center rounded-sm transition-all hover:bg-gray-50 ${!img ? "border-gray-200" : "border-[#003366]"}`}
                >
                  <img
                    className="w-full h-full object-cover p-1"
                    src={!img ? assets.upload_area : URL.createObjectURL(img)}
                    alt=""
                  />
                </div>
                <input
                  onChange={(e) => setters[index](e.target.files[0])}
                  type="file"
                  id={`image${index + 1}`}
                  hidden
                />
              </label>
            );
          })}
        </div>
      </div>

      {/* --- Product Info Section --- */}
      <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="md:col-span-2">
          <p className="text-[10px] font-bold tracking-widest uppercase text-gray-400 mb-2">
            Inventory Name
          </p>
          <input
            onChange={(e) => setName(e.target.value)}
            value={name}
            className="w-full border-b border-gray-200 py-2 outline-none focus:border-[#003366] transition-all text-sm"
            type="text"
            required
          />
        </div>

        <div className="md:col-span-2">
          <p className="text-[10px] font-bold tracking-widest uppercase text-gray-400 mb-2">
            Design Description
          </p>
          <textarea
            onChange={(e) => setDescription(e.target.value)}
            value={description}
            className="w-full border border-gray-100 p-3 outline-none focus:border-[#003366] transition-all text-sm h-32"
            required
          />
        </div>
      </div>

      {/* --- Logistics Section (NEW) --- */}
      <div className="w-full flex flex-wrap gap-8">
        <div>
          <p className="text-[10px] font-bold tracking-widest uppercase text-gray-400 mb-2">
            Price (Rs.)
          </p>
          <input
            onChange={(e) => setPrice(e.target.value)}
            value={price}
            className="border border-gray-100 px-4 py-2 text-sm outline-none w-32"
            type="Number"
            required
          />
        </div>

        <div>
          <p className="text-[10px] font-bold tracking-widest uppercase text-gray-400 mb-2">
            Stock Count
          </p>
          <input
            onChange={(e) => setStock(e.target.value)}
            value={stock}
            className="border border-gray-100 px-4 py-2 text-sm outline-none w-32"
            type="Number"
            required
          />
        </div>

        <div className="flex-1 min-w-[200px]">
          <p className="text-[10px] font-bold tracking-widest uppercase text-gray-400 mb-2">
            Supplier
          </p>
          <select
            onChange={(e) => setSupplier(e.target.value)}
            value={supplier}
            className="w-full border border-gray-100 px-4 py-2 text-sm outline-none"
            required
          >
            <option value="">Select Supplier</option>
            {suppliersList.map((item) => (
              <option key={item._id} value={item._id}>
                {item.supplierName}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* --- Taxonomy Section --- */}
      <div className="w-full flex flex-wrap gap-8">
        <div>
          <p className="text-[10px] font-bold tracking-widest uppercase text-gray-400 mb-2">
            Category
          </p>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="border border-gray-100 px-4 py-2 text-sm outline-none"
          >
            <option value="Men">Boy</option>
            <option value="Women">Girl</option>
          </select>
        </div>

        <div>
          <p className="text-[10px] font-bold tracking-widest uppercase text-gray-400 mb-2">
            Type
          </p>
          <select
            value={subCategory}
            onChange={(e) => setSubCategory(e.target.value)}
            className="border border-gray-100 px-4 py-2 text-sm outline-none"
          >
            <option value="Topwear">Topwear</option>
            <option value="Bottomwear">Bottomwear</option>
            <option value="Winterwear">Winterwear</option>
            <option value="Fullsuit">Fullsuit</option>
          </select>
        </div>
      </div>

      {/* --- Sizing Selection --- */}
      <div className="w-full">
        <p className="text-[10px] font-bold tracking-widest uppercase text-gray-400 mb-3">
          Available Boutique Sizes
        </p>
        <div className="flex gap-2">
          {["S", "M", "L", "XL", "XXL"].map((size) => (
            <div
              key={size}
              onClick={() =>
                setSizes((prev) =>
                  prev.includes(size)
                    ? prev.filter((item) => item !== size)
                    : [...prev, size],
                )
              }
              className={`w-12 h-12 flex items-center justify-center border text-[10px] font-bold transition-all cursor-pointer ${
                sizes.includes(size)
                  ? "bg-[#003366] text-white border-[#003366]"
                  : "bg-white text-gray-400 border-gray-100"
              }`}
            >
              {size}
            </div>
          ))}
        </div>
      </div>

      <div className="flex items-center gap-3 py-2">
        <input
          onChange={() => setBestseller((prev) => !prev)}
          checked={bestseller}
          type="checkbox"
          id="bestseller"
          className="accent-[#003366] w-4 h-4"
        />
        <label
          className="text-[10px] font-bold tracking-widest uppercase text-gray-600 cursor-pointer"
          htmlFor="bestseller"
        >
          Feature in Best Sellers
        </label>
      </div>

      <button
        type="submit"
        className="px-12 py-4 bg-[#003366] text-white text-[10px] font-bold tracking-[0.2em] uppercase hover:opacity-80 transition-all shadow-xl shadow-[#003366]/10"
      >
        {id ? "UPDATE PRODUCT" : "PUBLISH TO STORE"}
      </button>
    </form>
  );
};

export default Add;
