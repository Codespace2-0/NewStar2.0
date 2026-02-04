import axios from "axios";
import { useEffect, useState } from "react";
import { backendUrl, currency } from "../App";
import { toast } from "react-toastify";
import { Pencil, X } from "lucide-react";
import { useNavigate } from "react-router-dom";
import jsPDF from "jspdf";
import { autoTable } from "jspdf-autotable"; 
import { assets } from "../assets/assets";

const List = ({ token }) => {
  const [list, setList] = useState([]);
  const navigate = useNavigate();

  const fetchList = async () => {
    try {
      const response = await axios.get(backendUrl + "/api/product/list");
      if (response.data.success) {
        setList(response.data.products.reverse());
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error(error.message);
    }
  };

  const removeProduct = async (id) => {
    try {
      const response = await axios.post(
        backendUrl + "/api/product/remove",
        { id },
        { headers: { token } }
      );

      if (response.data.success) {
        toast.success(response.data.message);
        await fetchList();
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error(error.message);
    }
  };

  const editProduct = async (id) => {
    navigate("/add", { state: { id } });
  };

  const handleDownload = () => {
    const doc = new jsPDF();
      
    const xPosition = doc.internal.pageSize.width - 50; // X position (Right-aligned)
    const yPosition = 5; // Y position (Top of the page)
    const imageWidth = 40; // Image width
    const imageHeight = 20; // Image height
          
    doc.addImage(assets.logo, 'PNG', xPosition, yPosition, imageWidth, imageHeight);
      
    doc.setFontSize(18);
    doc.text("Product Detail List", 14, 20);
        
    const headers = [["Product Name", "Category", "Price", "Available Sizes","Uploaded On"]];
    const rows = list.map((item) => {
             
    const createdAt = new Date(item.createdAt);
    const date = createdAt.toLocaleDateString(); // Get the date part
    const time = createdAt.toLocaleTimeString(); // Get the time part
              
    return[
      item.name,
      item.category,
      item.price,
      item.sizes.map(size=>size),
      `${date}\n${time}`
      ]
    });
        
    autoTable(doc,{
      startY: 30,
      head: headers,
      body: rows,
    });
        
    doc.save("Product_List.pdf");
    };

  useEffect(() => {
    fetchList();
  }, []);

  return (
    <>
      <div className="flex items-center justify-between mb-2">
        <p>All Products List</p>
        <button
          onClick={handleDownload}
          className="px-3 py-1 text-white bg-blue-500 rounded"
        >
          Download PDF
        </button>
      </div>
      <div className="flex flex-col gap-2">
        <div className="hidden md:grid grid-cols-[1fr_3fr_1fr_1fr_1fr] items-center py-1 px-2 border bg-gray-100 text-sm">
          <b>Image</b>
          <b>Name</b>
          <b>Category</b>
          <b>Price</b>
          <b className="text-center">Action</b>
        </div>

        {list.map((item, index) => (
          <div
            className="grid grid-cols-[1fr_3fr_1fr] md:grid-cols-[1fr_3fr_1fr_1fr_1fr] items-center gap-2 py-1 px-2 border text-sm"
            key={index}
          >
            <img className="w-12" src={item.image[0]} alt="" />
            <p>{item.name}</p>
            <p>{item.category}</p>
            <p>
              {currency}
              {item.price}
            </p>
            <div className="flex justify-end gap-2 md:justify-center">
              <Pencil
                className="text-blue-500 cursor-pointer"
                size={18}
                onClick={() => editProduct(item._id)}
              />
              <X
                className="text-red-500 cursor-pointer"
                size={18}
                onClick={() => removeProduct(item._id)}
              />
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

export default List;




