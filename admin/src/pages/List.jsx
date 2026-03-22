import axios from "axios";
import { useEffect, useState } from "react";
import { backendUrl, currency } from "../App";
import { toast } from "react-toastify";
import { Pencil, Trash2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { jsPDF } from "jspdf";
import { autoTable } from "jspdf-autotable";
import { assets } from "../assets/assets";
import { addPdfLogo } from "../utils/pdf";

const List = ({ token }) => {
  const [list, setList] = useState([]);
  const navigate = useNavigate();
  const brandBlue = "#003366";

  const fetchList = async () => {
    try {
      const response = await axios.get(backendUrl + "/api/product/list");
      if (response.data.success) {
        setList(response.data.products.reverse());
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  const removeProduct = async (id) => {
    if (window.confirm("Are you sure you want to remove this star product?")) {
      try {
        const response = await axios.post(
          backendUrl + "/api/product/remove",
          { id },
          { headers: { token } },
        );
        if (response.data.success) {
          toast.success("Product removed successfully");
          await fetchList();
        }
      } catch (error) {
        toast.error(error.message);
      }
    }
  };

  const editProduct = (id) => {
    navigate("/add", { state: { id } });
  };

  const handleDownload = () => {
    const doc = new jsPDF();
    addPdfLogo(doc, 5);

    doc.setFontSize(18);
    doc.setTextColor(0, 51, 102);
    doc.text("Inventory Report", 14, 20);

    // --- Updated PDF Headers and Rows ---
    const headers = [
      ["Product", "Supplier", "Stock", "Category", "Price", "Date"],
    ];
    const rows = list.map((item) => [
      item.name,
      item.supplier?.supplierName || "N/A", // Pulling supplier name
      item.stock || 0, // Pulling stock
      item.category,
      `${currency} ${item.price}`,
      new Date(item.createdAt).toLocaleDateString(),
    ]);

    autoTable(doc, {
      startY: 30,
      head: headers,
      body: rows,
      headStyles: { fillColor: [0, 51, 102] },
    });

    doc.save("NewStar_Full_Inventory.pdf");
  };

  useEffect(() => {
    fetchList();
  }, []);

  return (
    <div className="w-full animate-fadeIn">
      <div className="flex flex-col sm:flex-row items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="text-xl font-bold text-gray-900 tracking-tight">
            Product Inventory
          </h1>
          <p className="text-xs text-gray-500 uppercase tracking-widest mt-1">
            Manage collection & logistics
          </p>
        </div>
        <button
          onClick={handleDownload}
          className="flex items-center gap-2 px-6 py-2.5 text-white text-[10px] font-bold tracking-widest uppercase transition-all hover:bg-black shadow-lg"
          style={{ backgroundColor: brandBlue }}
        >
          <img src={assets.order_icon} className="w-3 brightness-200" alt="" />
          Export Detailed Report
        </button>
      </div>

      <div className="bg-white border border-gray-100 rounded-sm overflow-hidden shadow-sm">
        {/* --- Updated Table Head Grid --- */}
        <div className="hidden md:grid grid-cols-[0.8fr_2fr_1.2fr_1fr_0.8fr_1fr_1fr] items-center py-4 px-6 bg-[#FDFBF7] border-b border-gray-100">
          <b className="text-[10px] tracking-widest uppercase text-gray-900">
            Preview
          </b>
          <b className="text-[10px] tracking-widest uppercase text-gray-900">
            Description
          </b>
          <b className="text-[10px] tracking-widest uppercase text-gray-900">
            Supplier
          </b>
          <b className="text-[10px] tracking-widest uppercase text-gray-900">
            Category
          </b>
          <b className="text-[10px] tracking-widest uppercase text-center text-gray-900">
            Stock
          </b>
          <b className="text-[10px] tracking-widest uppercase text-gray-900">
            Price
          </b>
          <b className="text-[10px] tracking-widest uppercase text-center text-gray-900">
            Actions
          </b>
        </div>

        <div className="flex flex-col">
          {list.length > 0 ? (
            list.map((item, index) => (
              <div
                // --- Updated Table Body Grid ---
                className="grid grid-cols-[1fr_2fr_1fr] md:grid-cols-[0.8fr_2fr_1.2fr_1fr_0.8fr_1fr_1fr] items-center gap-4 py-4 px-6 border-b border-gray-50 last:border-0 hover:bg-gray-50 transition-colors"
                key={index}
              >
                <img
                  className="w-16 h-20 object-cover rounded-sm bg-gray-50"
                  src={item.image[0]}
                  alt=""
                />

                <div>
                  <p className="font-bold text-gray-900 text-sm uppercase">
                    {item.name}
                  </p>
                  <p className="text-[10px] text-gray-400 mt-1 uppercase">
                    {item.subCategory}
                  </p>
                </div>

                {/* Supplier Name */}
                <p className="text-xs font-semibold text-gray-600 md:block hidden italic">
                  {item.supplier?.supplierName || "No Supplier"}
                </p>

                {/* Category Badge */}
                <p className="md:block hidden text-center md:text-left">
                  <span className="px-2 py-1 bg-[#F2EDE4] rounded-full text-[10px] font-bold text-[#003366]">
                    {item.category}
                  </span>
                </p>

                {/* Stock Count with Conditional Color */}
                <p
                  className={`text-xs font-bold text-center md:block hidden ${item.stock < 5 ? "text-red-500" : "text-gray-700"}`}
                >
                  {item.stock}
                </p>

                <p className="text-sm font-bold text-gray-900">
                  {currency}
                  {item.price.toLocaleString()}
                </p>

                <div className="flex justify-end gap-4 md:justify-center">
                  <div
                    onClick={() => editProduct(item._id)}
                    className="p-2 hover:bg-blue-50 text-blue-600 rounded-full cursor-pointer transition-colors"
                  >
                    <Pencil size={16} />
                  </div>
                  <div
                    onClick={() => removeProduct(item._id)}
                    className="p-2 hover:bg-red-50 text-red-500 rounded-full cursor-pointer transition-colors"
                  >
                    <Trash2 size={16} />
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="py-20 text-center text-gray-400 italic">
              No products found.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default List;
