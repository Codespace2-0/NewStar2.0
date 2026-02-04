// components/SupplierList.js

import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { backendUrl } from "../App"; 
import jsPDF from "jspdf";
import { autoTable } from "jspdf-autotable";  
import { assets } from "../assets/assets";

const SupplierList = () => {
  const [suppliers, setSuppliers] = useState([]);
  const [editSupplier, setEditSupplier] = useState(null);
    const [formData, setFormData] = useState({
      supName: "",
      supEmail: "",
      supPhone: "",
      supType: "",
      supAddress: "",
    });
  
    const [image, setImage] = useState(null);
    const [preview, setPreview] = useState(null);

  const fetchSuppliers = async () => {
    try {
      const response = await axios.get(`${backendUrl}/api/suppliers/all`);
      setSuppliers(response.data);
    } catch (error) {
      toast.error("Error fetching suppliers: " + error.message);
    }
  };

  // Function to handle deleting a supplier
  const handleDelete = async (id) => {
    try {
      const confirmDelete = window.confirm("Are you sure you want to delete this supplier?");
      if (!confirmDelete) return;

      await axios.delete(`${backendUrl}/api/suppliers/${id}`);
      toast.success("Supplier deleted successfully");
      
      // Remove the deleted supplier from the list
      setSuppliers(suppliers.filter(supplier => supplier._id !== id));
    } catch (error) {
      toast.error("Error deleting supplier: " + error.message);
    }
  };

  useEffect(() => {
    fetchSuppliers();
  }, []);

  const handleDownload = () => {
      const doc = new jsPDF();

      const xPosition = doc.internal.pageSize.width - 50; // X position (Right-aligned)
      const yPosition = 5; // Y position (Top of the page)
      const imageWidth = 40; // Image width
      const imageHeight = 20; // Image height
          
      doc.addImage(assets.logo, 'PNG', xPosition, yPosition, imageWidth, imageHeight);
  
      doc.setFontSize(18);
      doc.text("Supplier List", 14, 20);
    
      const headers = [["Name", "Email", "Type", "Phone ","Address","Date Supplied"]];
      const rows = suppliers.map((supplier) => {
        
        const createdAt = new Date(supplier.createdAt);
        const date = createdAt.toLocaleDateString(); // Get the date part
        const time = createdAt.toLocaleTimeString(); // Get the time part

        return[
        supplier.supplierName,
        supplier.supplierEmail,
        supplier.supplierType,
        supplier.supplierNumber,
        supplier.supplierAddress,
        `${date}\n${time}`
      ]});
    
      autoTable(doc,{
        startY: 30,
        head: headers,
        body: rows,
      });
    
      doc.save("suppliers.pdf");
    };

     // Handle edit button click
  const handleEditClick = (supplier) => {
    setEditSupplier(supplier._id);
    setFormData({
      supName: supplier.supplierName,
      supEmail: supplier.supplierEmail,
      supAddress: supplier.supplierAddress,
      supPhone: supplier.supplierNumber,
      supType: supplier.supplierType,
    });
    setPreview(supplier.image); // Set preview image from backend
    setImage(null); // Reset image file
  };

  // Handle form input change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  // Handle update
  const handleUpdate = async (e) => {
    e.preventDefault();

    const Data = new FormData();
    Object.keys(formData).forEach((key) => {
      Data.append(key, formData[key]);
    });

    if(image instanceof File){
      Data.append("image", image);
    }
    else{
      Data.append("image", preview);
    }
    try {
      await axios.put(`http://localhost:5000/api/suppliers/${editSupplier}`, Data);
      toast.success("Supplier Updated Successfully ");
      setFormData({ supName: "", supEmail: "", supPhone:"", supType: "", supAddress:"" });
      setImage(null);
      setPreview(null);
      fetchSuppliers();
      setEditSupplier(null);
    } catch (error) {
      console.error("Error updating Supplier:", error);
    }
  };

  return (
    
    <div>
      <div className="flex items-center justify-between mb-2">
      <h2 className="text-2xl font-bold mb-4">Supplier List</h2>
      <button
        onClick={handleDownload}
        className="px-4 py-2 bg-blue-600 text-white rounded mb-4"
      >
        Download as PDF
      </button>
      </div>

      {/* Update Form */}
      {editSupplier && (
      <div className="mb-6 p-4 border rounded-lg shadow-md bg-gray-100">
        <h2 className="text-xl font-bold mb-4">Edit Supplier</h2>

        <form onSubmit={handleUpdate} className="flex flex-col md:flex-row gap-6">
        {/* Left - Image Upload */}
        <div className="flex flex-col items-center md:items-start">
        <p className="mb-2 font-medium">Upload Image</p>
        <label htmlFor="image" className="cursor-pointer">
          <img
            src={preview||assets.upload_area }
            alt="Employee"
            className="w-40 h-56 object-cover rounded-md border mb-2"
          />
          <input
            id="image"
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleImageChange}
          />
          </label>
        </div>

        {/* Right - Form Inputs */}
        <div className="flex-1">
        <input
          type="text"
          name="supName"
          value={formData.supName}
          onChange={handleChange}
          placeholder="Name"
          className="border p-2 rounded w-full mb-2"
          required
        />
        <input
          type="email"
          name="supEmail"
          value={formData.supEmail}
          onChange={handleChange}
          placeholder="Email"
          className="border p-2 rounded w-full mb-2"
          required
        />
        <input
          type="text"
          name="supAddress"
          value={formData.supAddress}
          onChange={handleChange}
          placeholder="Address"
          className="border p-2 rounded w-full mb-2"
          required
        />
        <input
          type="text"
          name="supPhone"
          value={formData.supPhone}
          onChange={handleChange}
          placeholder="Phone No"
          className="border p-2 rounded w-full mb-2"
        />
        <input
          type="text"
          name="supType"
          value={formData.supType}
          onChange={handleChange}
          placeholder="Address"
          className="border p-2 rounded w-full mb-2"
        />
        <div className="flex gap-2">
          <button type="submit" className="bg-green-500 text-white px-4 py-2 rounded">
            Update
          </button>
          <button
            type="button"
            className="bg-gray-500 text-white px-4 py-2 rounded"
            onClick={() => setEditSupplier(null)}
          >
            Cancel
          </button>
          </div>
        </div>
        </form>
      </div>
      )}



      <div className="flex flex-col gap-2">
        <div className="hidden md:grid grid-cols-[1fr_3fr_1fr_1fr_1fr] items-center py-1 px-2 border bg-gray-100 text-sm">
          <b>Image</b>
          <b>Name</b>
          <b>Email</b>
          <b>Type</b>
          <b className="text-center">Action</b>
        </div>

        {suppliers.map((supplier) => (
          <div
            className="grid grid-cols-[1fr_3fr_1fr_1fr_1fr] items-center gap-2 py-1 px-2 border text-sm"
            key={supplier._id}  // Ensure you're using a unique key like _id
          >
            <img className="w-12 h-12 object-cover rounded-md" src={supplier.image} alt={supplier.supplierName} />
            <p>{supplier.supplierName}</p>
            <p>{supplier.supplierEmail}</p>
            <p>{supplier.supplierType}</p>
            <div className="flex justify-end gap-2 ">
              {/* Delete button */}
              <button
                    className="bg-blue-500 text-white px-2 py-1 rounded mr-2 "
                    onClick={() => handleEditClick(supplier)}
                  >
                    Edit
              </button>
              <button
                onClick={() => handleDelete(supplier._id)}
                className="bg-red-500 text-white py-1 px-3 rounded-md hover:bg-red-600"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SupplierList;