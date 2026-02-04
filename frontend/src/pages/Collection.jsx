import React, { useContext, useEffect, useState } from "react";
import Title from "../components/Title";
import ProductItem from "../components/ProductItem";
import { ShopContext } from "../context/ShopContext";
import { assets } from "../assets/assets";
import FloatingProductShowcase from "../components/floatingComponent";
import { FaTimes } from "react-icons/fa";

const Collection = () => {
  const { products, search, showSearch } = useContext(ShopContext);

  const [filterProducts, setFilterProducts] = useState([]);
  const [category, setCategory] = useState([]);
  const [subCategory, setSubCategory] = useState([]);
  const [showFilter, setShowFilter] = useState(false);
  const [showFloatimage, setshowFloatimage] = useState(false);
  const [sortType, setSortType] = useState("relavent");
  const [filteredCount, setFilteredCount] = useState(0);

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 12;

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
        item.name.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (category.length > 0) {
      productsCopy = productsCopy.filter((item) =>
        category.includes(item.category)
      );
    }

    if (subCategory.length > 0) {
      productsCopy = productsCopy.filter((item) =>
        subCategory.includes(item.subCategory)
      );
    }

    setFilterProducts(productsCopy);
    setFilteredCount(productsCopy.length);
    setCurrentPage(1); // Reset to page 1 when filter changes
  };

  const sortProduct = () => {
    let fpCopy = filterProducts.slice();

    switch (sortType) {
      case "low-high":
        setFilterProducts(fpCopy.sort((a, b) => a.price - b.price));
        break;
      case "high-low":
        setFilterProducts(fpCopy.sort((a, b) => b.price - a.price));
        break;
      default:
        applyFilter();
        break;
    }
  };

  useEffect(() => {
    applyFilter();
  }, [category, subCategory, search, showSearch, products]);

  useEffect(() => {
    sortProduct();
  }, [sortType]);

  // Pagination logic
  const indexOfLastProduct = currentPage * productsPerPage;
  const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
  const currentProducts = filterProducts.slice(indexOfFirstProduct, indexOfLastProduct);
  const totalPages = Math.ceil(filterProducts.length / productsPerPage);

  return (
    <div className="flex flex-col gap-1 pt-10 border-t sm:flex-row sm:gap-10 mx-10 my-20">
      <div>
        {showFloatimage && (
          <>
            <div className="fixed inset-0 bg-black bg-opacity-50 z-40"></div>
            <button
              className="fixed top-[22%] left-[71%] z-50 transform -translate-x-1/3 -translate-y-1/2"
              onClick={() => setshowFloatimage(false)}
            >
              <FaTimes size={24} color="red" />
            </button>
            <div className="z-50 relative">
              <FloatingProductShowcase />
            </div>
          </>
        )}
      </div>

      {/* Filter Section */}
      <div className="min-w-60 max-w-80 border-r-2 pr-12 h-auto">
        <p
          onClick={() => setShowFilter(!showFilter)}
          className="flex items-center gap-2 my-2 text-xl cursor-pointer dark:text-gray-200"
        >
          FILTERS
          <img
            className={`h-3 sm:hidden ${showFilter ? " rotate-90" : ""}`}
            src={assets.dropdown_icon}
            alt=""
          />
        </p>

        {/* Category Filter */}
        <div
          className={`bg-white rounded-xl shadow-lg pl-5 py-3 mt-6 ${
            showFilter ? "" : "hidden"
          } sm:block`}
        >
          <p className="mb-3 text-sm font-medium">CATEGORIES</p>
          <div className="flex flex-col gap-2 text-sm text-gray-800">
            {["Boy", "Girl"].map((item) => (
              <label key={item} className="flex items-center gap-3 cursor-pointer hover:text-black transition">
                <input
                  type="checkbox"
                  value={item}
                  onChange={toggleCategory}
                  className="w-4 h-4 accent-black"
                />
                {item}
              </label>
            ))}
          </div>
        </div>

        {/* SubCategory Filter */}
        <div
          className={`bg-white rounded-xl shadow-lg pl-5 py-3 my-5 ${
            showFilter ? "" : "hidden"
          } sm:block`}
        >
          <p className="mb-3 text-sm font-medium">TYPE</p>
          <div className="flex flex-col gap-3 text-sm text-gray-800">
            {["Topwear", "Bottomwear", "Winterwear"].map((item) => (
              <label key={item} className="flex items-center gap-3 cursor-pointer hover:text-black transition">
                <input
                  type="checkbox"
                  value={item}
                  onChange={toggleSubCategory}
                  className="w-4 h-4 accent-black"
                />
                {item}
              </label>
            ))}
          </div>
        </div>

        {/* Floating Showcase Button */}
        <div
          className={`bg-white rounded-xl shadow-lg px-5 py-3 my-5 ${
            showFilter ? "" : "hidden"
          } sm:block w-full`}
        >
          <p className="mb-3 text-sm font-medium text-left">Smart Suites</p>
          <div className="flex flex-col gap-3 text-sm text-gray-800 text-left break-words w-full">
            <p className="break-words">Click Below to Find a smart Suit for Yourself.</p>
            <button
              className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 w-max"
              onClick={() => setshowFloatimage(true)}
            >
              Click me
            </button>
          </div>
        </div>
      </div>

      {/* Product Listing Section */}
      <div className="flex-1">
        <div className="flex justify-between mb-4 text-base sm:text-2xl items-center">
          <Title text1={"ALL"} text2={"COLLECTIONS"} />

          <p className="text-sm text-gray-500 dark:text-gray-300">
            Showing {indexOfFirstProduct + 1}–{Math.min(indexOfLastProduct, filteredCount)} of {filteredCount} Products
          </p>

          <div className="flex flex-row gap-3 items-center">
            <p className="text-sm text-gray-500 dark:text-gray-300">Sort By:</p>
            <select
              onChange={(e) => setSortType(e.target.value)}
              className="text-sm bg-transparent dark:text-gray-200 dark:bg-[#0e0e18]"
            >
              <option value="relavent">All</option>
              <option value="low-high">Low to High</option>
              <option value="high-low">High to Low</option>
            </select>
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4 gap-y-6">
          {currentProducts.map((item, index) => (
            <ProductItem
              key={index}
              id={item._id}
              image={item.image}
              name={item.name}
              price={item.price}
              rating={4}
            />
          ))}
        </div>

        {/* Pagination Controls */}
        <div className="flex justify-center mt-10 gap-2">
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
            <button
              key={pageNum}
              onClick={() => setCurrentPage(pageNum)}
              className={`px-4 py-2 rounded ${
                currentPage === pageNum ? "bg-black dark:bg-white text-white dark:text-black" : "bg-gray-200 dark:bg-gray-800 dark:text-white"
              }`}
            >
              {pageNum}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Collection;
