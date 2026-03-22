import { useState } from "react";
import axios from "axios";
import { assets } from "../assets/assets";
import { toast } from "react-toastify";

const AddSupplier = () => {
  const brandBlue = "#003366";
  const brandCream = "#F2EDE4";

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

    try {
      await axios.post("http://localhost:5000/api/suppliers/add", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      toast.success("New Partner onboarded successfully");
      setSupplierData({ supplierName: "", supplierEmail: "", supplierNumber: "", supplierAddress: "", supplierType: "" });
      setImage(null);
      setPreview(null);
    } catch (error) {
      toast.error("Error archiving supplier data");
    }
  };

  return (
    <div className="w-full max-w-5xl">
      <div className="mb-10">
        <h1 className="text-xl font-bold text-gray-900 tracking-tight">Onboard New Supplier</h1>
        <p className="text-[10px] text-gray-500 uppercase tracking-[0.2em] mt-1">Supply Chain & Partner Management</p>
      </div>

      <form className="grid grid-cols-1 md:grid-cols-2 gap-16" onSubmit={handleSubmit}>
        
        {/* Left Column: Core Identity */}
        <div className="flex flex-col gap-8">
          <div className="bg-[#FDFBF7] p-6 border border-gray-100 rounded-sm">
            <p className="text-[11px] font-bold tracking-widest uppercase text-gray-900 mb-4">Partner Identity / Logo</p>
            <label htmlFor="image" className="cursor-pointer flex items-center gap-6">
              <div className="relative group">
                <img 
                  src={preview || assets.upload_area} 
                  alt="Supplier" 
                  className="w-28 h-28 object-cover rounded-sm border-2 border-dashed border-gray-200 group-hover:border-[#003366] transition-all" 
                />
                <div className="absolute inset-0 bg-[#003366]/5 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="text-[8px] font-bold text-[#003366] uppercase">Upload Logo</span>
                </div>
              </div>
              <p className="text-[10px] text-gray-400 max-w-[150px] leading-relaxed italic">Upload the supplier's official logo or business representative portrait.</p>
              <input id="image" type="file" accept="image/*" className="hidden" onChange={handleImageChange} />
            </label>
          </div>

          <div className="space-y-6">
            <div>
              <p className="text-[11px] font-bold tracking-widest uppercase text-gray-900 mb-2">Business Name</p>
              <input 
                className="w-full py-3 border-b border-gray-200 outline-none focus:border-[#003366] transition-all text-sm text-gray-900 placeholder:text-gray-300" 
                type="text" name="supplierName" value={supplierData.supplierName} onChange={handleInputChange} placeholder="ENTER REGISTERED NAME" required 
              />
            </div>

            <div>
              <p className="text-[11px] font-bold tracking-widest uppercase text-gray-900 mb-2">Official Email</p>
              <input 
                className="w-full py-3 border-b border-gray-200 outline-none focus:border-[#003366] transition-all text-sm text-gray-900 placeholder:text-gray-300" 
                type="email" name="supplierEmail" value={supplierData.supplierEmail} onChange={handleInputChange} placeholder="PARTNER@NEWSTAR.COM" required 
              />
            </div>

            <div>
              <p className="text-[11px] font-bold tracking-widest uppercase text-gray-900 mb-2">Mobile Hotline</p>
              <input 
                className="w-full py-3 border-b border-gray-200 outline-none focus:border-[#003366] transition-all text-sm text-gray-900 placeholder:text-gray-300" 
                type="text" name="supplierNumber" value={supplierData.supplierNumber} onChange={handleInputChange} placeholder="+94 XX XXX XXXX" required 
              />
            </div>
          </div>
        </div>

        {/* Right Column: Classification & Logistics */}
        <div className="flex flex-col gap-8">
          <div className="space-y-8">
            <div>
              <p className="text-[11px] font-bold tracking-widest uppercase text-gray-900 mb-2">Supplier Classification</p>
              <select 
                className="w-full px-4 py-3 border border-gray-100 bg-[#FDFBF7] text-sm outline-none cursor-pointer focus:border-[#003366]" 
                name="supplierType" value={supplierData.supplierType} onChange={handleInputChange} required
              >
                <option value="" disabled>SELECT CLASSIFICATION</option>
                <option value="Regular">Regular Partner</option>
                <option value="New">New / Trial Supplier</option>
              </select>
            </div>

            <div>
              <p className="text-[11px] font-bold tracking-widest uppercase text-gray-900 mb-2">Business Address</p>
              <textarea 
                className="w-full px-4 py-3 border border-gray-100 bg-[#FDFBF7] text-sm outline-none focus:border-[#003366] h-32" 
                name="supplierAddress" value={supplierData.supplierAddress} onChange={handleInputChange} placeholder="ENTER FULL PHYSICAL ADDRESS" required 
              />
            </div>
          </div>

          <div className="pt-10">
            <button 
              type="submit" 
              className="w-full md:w-auto px-12 py-4 text-[11px] font-bold tracking-[0.2em] uppercase text-white transition-all duration-500 hover:bg-black shadow-xl shadow-[#003366]/10"
              style={{ backgroundColor: brandBlue }}
            >
              Add New Partner
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default AddSupplier;