import React, { useContext, useEffect, useState } from "react";
import Title from "../components/Title";
import ProductItem from "../components/ProductItem";
import { ShopContext } from "../context/ShopContext";
import { assets } from "../assets/assets";
import { motion, AnimatePresence } from "framer-motion";

const Collection = () => {
  const { products, search, showSearch } = useContext(ShopContext);
  const [filterProducts, setFilterProducts] = useState([]);
  const [category, setCategory] = useState([]);
  const [subCategory, setSubCategory] = useState([]);
  const [showFilter, setShowFilter] = useState(false);
  const [sortType, setSortType] = useState("relavent");
  const [priceRange, setPriceRange] = useState(1000); // Smart Price Slider

  const brandBlue = "#003366";

  const toggleCategory = (e) => {
    if (category.includes(e.target.value)) {
      setCategory((prev) => prev.filter((a) => a !== e.target.value));
    } else {
      setCategory((prev) => [...prev, e.target.value]);
    }
  };

  const toggleSubCategory = (e) => {
    if (subCategory.includes(e.target.value)) {
      setSubCategory((prev) => prev.filter((a) => a !== e.target.value));
    } else {
      setSubCategory((prev) => [...prev, e.target.value]);
    }
  };

  const applyFilter = () => {
    let productsCopy = products.slice();

    if (showSearch && search) {
      productsCopy = productsCopy.filter((item) =>
        item.name.toLowerCase().includes(search.toLowerCase()),
      );
    }

    if (category.length > 0) {
      productsCopy = productsCopy.filter((item) =>
        category.includes(item.category),
      );
    }

    if (subCategory.length > 0) {
      productsCopy = productsCopy.filter((item) =>
        subCategory.includes(item.subCategory),
      );
    }

    // Smart Filter: Price Range logic
    productsCopy = productsCopy.filter((item) => item.price <= priceRange);

    // Apply Sorting
    if (sortType === "low-high") {
      productsCopy.sort((a, b) => a.price - b.price);
    } else if (sortType === "high-low") {
      productsCopy.sort((a, b) => b.price - a.price);
    }

    setFilterProducts(productsCopy);
  };

  useEffect(() => {
    applyFilter();
  }, [
    category,
    subCategory,
    search,
    showSearch,
    products,
    sortType,
    priceRange,
  ]);

  return (
    <div className="flex flex-col sm:flex-row gap-1 sm:gap-14 pt-24 px-4 sm:px-[5vw] md:px-[7vw] lg:px-[5vw] mb-20">
      {/* --- Filter Sidebar --- */}
      <div className="min-w-60">
        <div
          onClick={() => setShowFilter(!showFilter)}
          className="flex items-center gap-2 mb-6 cursor-pointer group"
        >
          <p
            className="text-xs font-bold tracking-[0.3em] uppercase"
            style={{ color: brandBlue }}
          >
            Filters
          </p>
          <img
            className={`h-2 transition-transform sm:hidden ${
              showFilter ? "rotate-90" : ""
            }`}
            src={assets.dropdown_icon}
            alt=""
          />
        </div>

        <div
          className={`${
            showFilter ? "block" : "hidden"
          } sm:block space-y-10 sticky top-32`}
        >
          {/* Category Section */}
          <div className="border-l-2 pl-6" style={{ borderColor: brandBlue }}>
            <p className="mb-4 text-[11px] font-black tracking-widest uppercase text-gray-400">
              Categories
            </p>
            <div className="flex flex-col gap-3 text-xs font-medium text-gray-600">
              {["Boy", "Girl"].map((cat) => (
                <label
                  key={cat}
                  className="flex items-center gap-3 cursor-pointer hover:text-black transition-colors"
                >
                  <input
                    className="accent-[#003366] w-3 h-3"
                    type="checkbox"
                    value={cat === "Boy" ? "Boy" : "Girl"}
                    onChange={toggleCategory}
                  />
                  {cat}
                </label>
              ))}
            </div>
          </div>

          {/* Sub Category Section */}
          <div className="border-l-2 pl-6 border-gray-100">
            <p className="mb-4 text-[11px] font-black tracking-widest uppercase text-gray-400">
              Type
            </p>
            <div className="flex flex-col gap-3 text-xs font-medium text-gray-600">
              {["Topwear", "Bottomwear", "Winterwear"].map((sub) => (
                <label
                  key={sub}
                  className="flex items-center gap-3 cursor-pointer hover:text-black transition-colors"
                >
                  <input
                    className="accent-[#003366] w-3 h-3"
                    type="checkbox"
                    value={sub}
                    onChange={toggleSubCategory}
                  />
                  {sub}
                </label>
              ))}
            </div>
          </div>

          {/* Price Slider */}
          <div className="border-l-2 pl-6 border-gray-100">
            <p className="mb-4 text-[11px] font-black tracking-widest uppercase text-gray-400">
              Price Range
            </p>
            <input
              type="range"
              min="0"
              max="5000"
              value={priceRange}
              onChange={(e) => setPriceRange(Number(e.target.value))}
              className="w-full accent-[#003366] h-1 bg-gray-200 rounded-lg appearance-none cursor-pointer"
            />
            <p
              className="mt-2 text-[10px] font-bold"
              style={{ color: brandBlue }}
            >
              Under Rs.{priceRange}
            </p>
          </div>
        </div>
      </div>

      {/* --- Product Grid Content --- */}
      <div className="flex-1">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-10">
          <Title text1={"ALL"} text2={"COLLECTIONS"} />

          <div className="relative inline-block w-full md:w-auto">
            <select
              onChange={(e) => setSortType(e.target.value)}
              className="appearance-none bg-[#FDFBF7] border border-gray-200 px-6 py-2.5 text-[10px] font-bold tracking-widest uppercase w-full outline-none focus:border-[#003366] cursor-pointer"
              style={{ color: brandBlue }}
            >
              <option value="relavent">Sort by: Relevant</option>
              <option value="low-high">Sort by: Price (Low - High)</option>
              <option value="high-low">Sort by: Price (High - Low)</option>
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-gray-400">
              <img className="h-2" src={assets.dropdown_icon} alt="" />
            </div>
          </div>
        </div>

        {/* Product Grid with AnimatePresence for smooth filtering */}
        <motion.div
          layout
          className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 gap-y-10"
        >
          <AnimatePresence>
            {filterProducts.map((item) => (
              <motion.div
                layout
                key={item._id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
              >
                <ProductItem
                  id={item._id}
                  image={item.image}
                  name={item.name}
                  price={item.price}
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filterProducts.length === 0 && (
          <div className="py-40 text-center">
            <p className="text-gray-400 italic font-serif">
              We couldn't find any stars matching your selection.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Collection;
