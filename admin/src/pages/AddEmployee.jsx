import { useState } from "react";
import { assets } from "../assets/assets";
import axios from "axios";
import { toast } from "react-toastify";
import { motion } from "framer-motion";

const AddEmployee = () => {
  const brandBlue = "#003366";
  const brandCream = "#F2EDE4";

  const [formData, setFormData] = useState({
    empName: "",
    empEmail: "",
    empPassword: "",
    role: "",
    phone: "",
    address: ""
  });
  
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const Data = new FormData();
    Object.keys(formData).forEach((key) => {
      Data.append(key, formData[key]);
    });
    image && Data.append("image", image);
    
    try {
      await axios.post("http://localhost:5000/api/employees/add", Data ,{
        headers: { "Content-Type": "multipart/form-data" },
      });
      toast.success("Team member successfully onboarded");
      setFormData({ empName: "", empEmail: "", empPassword: "", role: "", phone: "", address:"" });
      setImage(null);
      setPreview(null);
    } catch (error) {
      toast.error(error.response?.data?.message || "Error onboarding employee");
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }} 
      animate={{ opacity: 1, y: 0 }}
      className="w-full max-w-5xl"
    >
      <div className="mb-10">
        <h1 className="text-xl font-bold text-gray-900 tracking-tight">Onboard New Team Member</h1>
        <p className="text-[10px] text-gray-500 uppercase tracking-[0.2em] mt-1">HR & Internal Management</p>
      </div>

      <form className="grid grid-cols-1 md:grid-cols-2 gap-12 bg-white" onSubmit={handleSubmit}>
        
        {/* Left Column: Personal Profile */}
        <div className="flex flex-col gap-6">
          <div className="bg-[#FDFBF7] p-6 border border-gray-100 rounded-sm">
            <p className="text-[11px] font-bold tracking-widest uppercase text-gray-900 mb-4">Profile Portrait</p>
            <label htmlFor="image" className="cursor-pointer flex items-center gap-6">
              <div className="relative group">
                <img
                  src={preview || assets.upload_area}
                  alt="Employee"
                  className="w-28 h-28 object-cover rounded-full border-2 border-dashed border-gray-200 group-hover:border-[#003366] transition-all"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-black/5 opacity-0 group-hover:opacity-100 rounded-full transition-opacity">
                  <span className="text-[8px] text-gray-600 font-bold uppercase">Update</span>
                </div>
              </div>
              <p className="text-[10px] text-gray-400 max-w-[120px] leading-relaxed">Recommended: Square PNG/JPG for profile consistency.</p>
              <input id="image" type="file" accept="image/*" className="hidden" onChange={handleImageChange} />
            </label>
          </div>

          <div className="space-y-4">
            <div>
              <p className="text-[11px] font-bold tracking-widest uppercase text-gray-900 mb-2">Full Name</p>
              <input
                className="w-full px-4 py-3 border-b border-gray-200 outline-none focus:border-[#003366] text-sm text-gray-900 placeholder:text-gray-300"
                type="text"
                name="empName"
                value={formData.empName}
                onChange={handleChange}
                placeholder="E.G. JULIAN BROOKS"
                required
              />
            </div>

            <div>
              <p className="text-[11px] font-bold tracking-widest uppercase text-gray-900 mb-2">Corporate Email</p>
              <input
                className="w-full px-4 py-3 border-b border-gray-200 outline-none focus:border-[#003366] text-sm text-gray-900 placeholder:text-gray-300"
                type="email"
                name="empEmail"
                value={formData.empEmail}
                onChange={handleChange}
                placeholder="EMPLOYEE@NEWSTAR.COM"
                required
              />
            </div>

            <div>
              <p className="text-[11px] font-bold tracking-widest uppercase text-gray-900 mb-2">Access Password</p>
              <input
                className="w-full px-4 py-3 border-b border-gray-200 outline-none focus:border-[#003366] text-sm text-gray-900 placeholder:text-gray-300"
                type="password"
                name="empPassword"
                value={formData.empPassword}
                onChange={handleChange}
                placeholder="••••••••"
                required
              />
            </div>
          </div>
        </div>

        {/* Right Column: Roles & Logistics */}
        <div className="flex flex-col gap-6">
          <div className="space-y-6">
            <div>
              <p className="text-[11px] font-bold tracking-widest uppercase text-gray-900 mb-2">Assigned Role</p>
              <select
                className="w-full px-4 py-3 border border-gray-100 bg-[#FDFBF7] text-sm outline-none cursor-pointer focus:border-[#003366]"
                name="role"
                value={formData.role}
                onChange={handleChange}
                required
              >
                <option value="" disabled>SELECT ORGANIZATIONAL ROLE</option>
                <option value="Admin">Admin</option>
                <option value="Manager">Manager</option>
                <option value="Staff">Staff</option>
              </select>
            </div>

            <div>
              <p className="text-[11px] font-bold tracking-widest uppercase text-gray-900 mb-2">Contact Number</p>
              <input
                className="w-full px-4 py-3 border-b border-gray-200 outline-none focus:border-[#003366] text-sm text-gray-900 placeholder:text-gray-300"
                type="text"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="+94 XX XXX XXXX"
                required
              />
            </div>

            <div>
              <p className="text-[11px] font-bold tracking-widest uppercase text-gray-900 mb-2">Residential Address</p>
              <textarea
                className="w-full px-4 py-3 border border-gray-100 bg-[#FDFBF7] text-sm outline-none focus:border-[#003366] h-32"
                name="address"
                value={formData.address}
                onChange={handleChange}
                placeholder="ENTER FULL MAILING ADDRESS"
                required
              />
            </div>
          </div>

          <div className="pt-6">
            <button 
              type="submit" 
              className="w-full md:w-auto px-12 py-4 text-[10px] font-bold tracking-[0.2em] uppercase text-white transition-all duration-500 hover:bg-black shadow-xl shadow-[#003366]/10"
              style={{ backgroundColor: brandBlue }}
            >
              Add New Star Member
            </button>
          </div>
        </div>
      </form>
    </motion.div>
  );
};

export default AddEmployee;