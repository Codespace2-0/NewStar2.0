2// Updated AddSupplier Component
import { useState } from "react";
import axios from "axios";
import { assets } from "../assets/assets";
import { toast } from "react-toastify";

const AddSupplier = () => {
  const [supplierData, setSupplierData] = useState({
    supplierName: "",
    supplierEmail: "",
    supplierNumber: "",
    supplierAddress: "",
    supplierType: "",
  });
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);

  const handleInputChange = (e) => {
    setSupplierData({ ...supplierData, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    Object.keys(supplierData).forEach((key) => {
      formData.append(key, supplierData[key]);
    });
    image && formData.append("image", image);
    console.log(image);

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^[0-9]{10}$/;

        if (!emailRegex.test(supplierData.supplierEmail)) {
        toast.error('Please enter a valid email address.');
        return;
        }

        if (!phoneRegex.test(supplierData.supplierNumber)) {
        toast.error('Please enter a valid phone number (10 digits).');
        return;
        }

    try {
      await axios.post("http://localhost:5000/api/suppliers/add", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      toast.success("Supplier Added ");
      setSupplierData({ supplierName: "", supplierEmail: "", supplierNumber: "", supplierAddress: "", supplierType: "" });
      setImage(null);
      setPreview(null);
    } catch (error) {
      alert("Error adding supplier: " + error.response?.data?.error || error.message);
    }
  };

  return (
    <form className="grid grid-cols-2 gap-20 w-3/4 max-w-3xl" onSubmit={handleSubmit}>
      {/* Left Column */}
      <div className="flex flex-col gap-3">
        <div>
          <p className="mb-2">Upload Image</p>
          <label htmlFor="image" className="cursor-pointer flex flex-col ">
            <img src={preview || assets.upload_area} alt="Supplier" className="w-32 h-32 object-cover rounded-md border" />
            <input id="image" type="file" accept="image/*" className="hidden" onChange={handleImageChange} />
          </label>
        </div>

        <div>
          <p className="mb-2">Supplier Name</p>
          <input className="w-full px-3 py-2 border rounded-md" type="text" name="supplierName" value={supplierData.supplierName} onChange={handleInputChange} placeholder="Enter supplier name" required />
        </div>

        <div>
          <p className="mb-2">Supplier Email</p>
          <input className="w-full px-3 py-2 border rounded-md" type="email" name="supplierEmail" value={supplierData.supplierEmail} onChange={handleInputChange} placeholder="Enter supplier email" required />
        </div>

        <div>
          <p className="mb-2">Supplier Mobile Number</p>
          <input className="w-full px-3 py-2 border rounded-md" type="text" name="supplierNumber" value={supplierData.supplierNumber} onChange={handleInputChange} placeholder="Enter mobile number" required />
        </div>
      </div>

      {/* Right Column */}
      <div className="flex flex-col gap-3">
        <div>
          <p className="mb-2">Supplier Type</p>
          <select className="w-full px-3 py-2 border rounded-md" name="supplierType" value={supplierData.supplierType} onChange={handleInputChange} required>
            <option value="" disabled>Select type</option>
            <option value="Regular">Regular</option>
            <option value="New">New</option>
          </select>
        </div>

        <div>
          <p className="mb-2">Supplier Address</p>
          <textarea className="w-full px-3 py-2 border rounded-md" name="supplierAddress" value={supplierData.supplierAddress} onChange={handleInputChange} placeholder="Enter address" required />
        </div>

        <div className="ml-20">
          <button type="submit" className="w-40 py-3 mt-10 bg-black text-white rounded-md hover:bg-gray-800 transition duration-200">
            Add Supplier
          </button>
        </div>
      </div>
    </form>
  );
};

export default AddSupplier;