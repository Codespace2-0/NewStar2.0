import { useEffect, useState } from "react";
import axios from "axios";
import { jsPDF } from "jspdf";
import { autoTable } from "jspdf-autotable"; 
import { assets } from "../assets/assets";
import { toast } from "react-toastify";
import { Pencil, Trash2, UserPlus, Download } from "lucide-react";
import { addPdfLogo } from "../utils/pdf";

const EmployeeList = () => {
  const [employees, setEmployees] = useState([]);
  const [editEmployee, setEditEmployee] = useState(null);
  const [formData, setFormData] = useState({
    empName: "",
    empEmail: "",
    role: "",
    phone: "",
    address: "",
  });

  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  
  const brandBlue = "#003366";
  const brandCream = "#F2EDE4";

  const fetchEmployees = async () => {
    try {
      const response = await axios.get("http://localhost:5000/api/employees");
      setEmployees(response.data);
    } catch (error) {
      toast.error("Error accessing personnel registry");
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  const handleDownload = () => {
    const doc = new jsPDF();
    addPdfLogo(doc, 10);

    doc.setFont("helvetica", "bold");
    doc.setFontSize(20);
    doc.setTextColor(0, 51, 102); // New Star Blue
    doc.text("Official Employee Directory", 14, 25);
  
    const headers = [["Name", "Email", "Role", "Phone", "Address", "Joined"]];
    const rows = employees.map((emp) => [
      emp.empName.toUpperCase(),
      emp.empEmail,
      emp.role,
      emp.phone,
      emp.address,
      new Date(emp.createdAt).toLocaleDateString()
    ]);
  
    autoTable(doc, {
      startY: 35,
      head: headers,
      body: rows,
      headStyles: { fillColor: [0, 51, 102] },
      styles: { fontSize: 9 }
    });
  
    doc.save("NewStar_Staff_List.pdf");
  };

  const deleteEmployee = async (id) => {
    if (window.confirm("Are you sure you want to remove this team member?")) {
      try {
        await axios.delete(`http://localhost:5000/api/employees/${id}`);
        setEmployees(employees.filter((employee) => employee._id !== id));
        toast.success("Employee record removed");
      } catch (error) {
        toast.error("Unauthorized or server error during deletion");
      }
    }
  };

  const handleEditClick = (employee) => {
    setEditEmployee(employee._id);
    setFormData({
      empName: employee.empName,
      empEmail: employee.empEmail,
      role: employee.role,
      phone: employee.phone,
      address: employee.address,
    });
    setPreview(employee.image);
  };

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

  const handleUpdate = async (e) => {
    e.preventDefault();
    const Data = new FormData();
    Object.keys(formData).forEach((key) => Data.append(key, formData[key]));
    if(image instanceof File) Data.append("image", image);
    else Data.append("image", preview);

    try {
      await axios.put(`http://localhost:5000/api/employees/${editEmployee}`, Data);
      toast.success("Personnel data updated successfully");
      setEditEmployee(null);
      fetchEmployees();
    } catch (error) {
      toast.error("Update failed");
    }
  };

  return (
    <div className="w-full">
      {/* --- Page Header --- */}
      <div className="flex flex-col md:flex-row items-center justify-between mb-10 gap-6">
        <div>
          <h2 className="text-xl font-bold text-gray-900 tracking-tight">Staff Directory</h2>
          <p className="text-[10px] text-gray-500 uppercase tracking-[0.2em] mt-1">Personnel & Access Management</p>
        </div>
        <button
          onClick={handleDownload}
          className="flex items-center gap-2 px-6 py-2.5 text-white text-[10px] font-bold tracking-widest uppercase hover:bg-black transition-all shadow-lg"
          style={{ backgroundColor: brandBlue }}
        >
          <Download size={14} />
          Export Personnel PDF
        </button>
      </div>

      {/* --- Edit Modal Style Form --- */}
      {editEmployee && (
        <div className="mb-12 p-8 bg-[#FDFBF7] border border-[#003366]/10 rounded-sm">
          <h3 className="text-xs font-bold tracking-[0.3em] uppercase mb-8" style={{ color: brandBlue }}>
            Update Employee Profile
          </h3>

          <form onSubmit={handleUpdate} className="flex flex-col lg:flex-row gap-10">
            <div className="flex flex-col items-center">
              <label htmlFor="image" className="cursor-pointer group relative">
                <img
                  src={preview || assets.upload_area}
                  className="w-32 h-40 object-cover rounded-sm border-2 border-dashed border-gray-200 group-hover:border-[#003366] transition-all"
                  alt="Preview"
                />
                <input id="image" type="file" accept="image/*" className="hidden" onChange={handleImageChange} />
              </label>
            </div>

            <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-4">
              <input type="text" name="empName" value={formData.empName} onChange={handleChange} placeholder="FULL NAME" className="border-b border-gray-200 py-2 outline-none focus:border-[#003366] text-sm uppercase tracking-wider" required />
              <input type="email" name="empEmail" value={formData.empEmail} onChange={handleChange} placeholder="EMAIL" className="border-b border-gray-200 py-2 outline-none focus:border-[#003366] text-sm" required />
              <input type="text" name="role" value={formData.role} onChange={handleChange} placeholder="ROLE" className="border-b border-gray-200 py-2 outline-none focus:border-[#003366] text-sm uppercase tracking-wider" required />
              <input type="text" name="phone" value={formData.phone} onChange={handleChange} placeholder="PHONE" className="border-b border-gray-200 py-2 outline-none focus:border-[#003366] text-sm" />
              <input type="text" name="address" value={formData.address} onChange={handleChange} placeholder="ADDRESS" className="border-b border-gray-200 py-2 outline-none focus:border-[#003366] text-sm md:col-span-2" />
              
              <div className="flex gap-4 mt-4">
                <button type="submit" className="px-8 py-3 bg-[#003366] text-white text-[10px] font-bold tracking-widest uppercase hover:bg-black transition-all">Save Changes</button>
                <button type="button" onClick={() => setEditEmployee(null)} className="px-8 py-3 border border-gray-200 text-gray-400 text-[10px] font-bold tracking-widest uppercase hover:bg-gray-100">Cancel</button>
              </div>
            </div>
          </form>
        </div>
      )}

      {/* --- Staff Table --- */}
      <div className="bg-white border border-gray-100 rounded-sm overflow-x-auto shadow-sm">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-[#FDFBF7] border-b border-gray-100">
              <th className="p-4 text-[10px] font-bold tracking-widest uppercase text-gray-900">Portrait</th>
              <th className="p-4 text-[10px] font-bold tracking-widest uppercase text-gray-900">Name</th>
              <th className="p-4 text-[10px] font-bold tracking-widest uppercase text-gray-900">Role</th>
              <th className="p-4 text-[10px] font-bold tracking-widest uppercase text-gray-900">Contact</th>
              <th className="p-4 text-[10px] font-bold tracking-widest uppercase text-gray-900">Address</th>
              <th className="p-4 text-[10px] font-bold tracking-widest uppercase text-center text-gray-900">Actions</th>
            </tr>
          </thead>
          <tbody>
            {employees.length > 0 ? (
              employees.map((employee) => (
                <tr key={employee._id} className="border-b border-gray-50 last:border-0 hover:bg-[#F2EDE4]/30 transition-colors">
                  <td className="p-4">
                    <img className="w-10 h-10 object-cover rounded-full border border-gray-100 shadow-sm" src={employee.image} alt="" />
                  </td>
                  <td className="p-4">
                    <p className="text-xs font-bold text-gray-900 uppercase tracking-tight">{employee.empName}</p>
                    <p className="text-[9px] text-gray-400">{employee.empEmail}</p>
                  </td>
                  <td className="p-4">
                    <span className="px-2 py-1 bg-[#F2EDE4] rounded-full text-[9px] font-bold text-[#003366] uppercase">
                      {employee.role}
                    </span>
                  </td>
                  <td className="p-4 text-xs text-gray-600">{employee.phone}</td>
                  <td className="p-4 text-xs text-gray-500 truncate max-w-[150px]">{employee.address}</td>
                  <td className="p-4">
                    <div className="flex justify-center gap-3">
                      <button onClick={() => handleEditClick(employee)} className="p-2 text-blue-600 hover:bg-blue-50 rounded-full transition-colors">
                        <Pencil size={15} />
                      </button>
                      <button onClick={() => deleteEmployee(employee._id)} className="p-2 text-red-500 hover:bg-red-50 rounded-full transition-colors">
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="text-center p-12 text-gray-400 italic font-serif">Registry is currently empty.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default EmployeeList;
