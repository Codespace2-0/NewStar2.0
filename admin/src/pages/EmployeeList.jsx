import { useEffect, useState } from "react";
import axios from "axios";
import jsPDF from "jspdf";
import { autoTable } from "jspdf-autotable"; 
import { assets } from "../assets/assets";
import { toast } from "react-toastify";
import { Pencil, X } from "lucide-react";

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

  const fetchEmployees = async () => {
    try {
      const response = await axios.get("http://localhost:5000/api/employees");
      setEmployees(response.data);
    } catch (error) {
      console.error("Error fetching employees:", error);
    }
  };


  useEffect(() => {
    fetchEmployees();
  }, []);

  
  const handleDownload = () => {
    const doc = new jsPDF();

    const xPosition = doc.internal.pageSize.width - 50; // X position (Right-aligned)
    const yPosition = 5; // Y position (Top of the page)
    const imageWidth = 40; // Image width
    const imageHeight = 20; // Image height
    
    doc.addImage(assets.logo, 'PNG', xPosition, yPosition, imageWidth, imageHeight);

    doc.setFontSize(18);
    doc.text("Employee List", 14, 20);
  
    const headers = [["Name", "Email", "Role", "Phone ","Address","Created On"]];
    const rows = employees.map((emp) =>{ 
      
      const createdAt = new Date(emp.createdAt);
      const date = createdAt.toLocaleDateString(); // Get the date part
      const time = createdAt.toLocaleTimeString(); // Get the time part

      return[
      emp.empName,
      emp.empEmail,
      emp.role,
      emp.phone,
      emp.address,
      `${date}\n${time}`
    ]});
  
    autoTable(doc,{
      startY: 30,
      head: headers,
      body: rows,
    });
  
    doc.save("employees.pdf");
  };

  // Handle delete
  const deleteEmployee = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/employees/${id}`);
      setEmployees(employees.filter((employee) => employee._id !== id));
    } catch (error) {
      console.error("Error deleting employee:", error);
    }
  };

  // Handle edit button click
  const handleEditClick = (employee) => {
    setEditEmployee(employee._id);
    setFormData({
      empName: employee.empName,
      empEmail: employee.empEmail,
      role: employee.role,
      phone: employee.phone,
      address: employee.address,
    })
    setPreview(employee.image);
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
      await axios.put(`http://localhost:5000/api/employees/${editEmployee}`, Data);
      toast.success("Employee Updated Successfully ");
      setFormData({ empName: "", empEmail: "", empPassword: "", role: "", phone: "",address:"" });
      setImage(null);
      setPreview(null);
      fetchEmployees();
      setEditEmployee(null);
    } catch (error) {
      console.error("Error updating employee:", error);
    }
  };

  return (
    <div className="container mx-auto p-4">
      
      <div className="flex items-center justify-between mb-2">
      <h2 className="text-2xl font-bold mb-4">Employee List</h2>
      <button
        onClick={handleDownload}
        className="px-4 py-2 bg-blue-600 text-white rounded mb-4"
      >
        Download as PDF
      </button>
      </div>

      {/* Update Form */}
      {editEmployee && (
      <div className="mb-6 p-4 border rounded-lg shadow-md bg-gray-100">
        <h2 className="text-xl font-bold mb-4">Edit Employee</h2>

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
          name="empName"
          value={formData.empName}
          onChange={handleChange}
          placeholder="Name"
          className="border p-2 rounded w-full mb-2"
          required
        />
        <input
          type="email"
          name="empEmail"
          value={formData.empEmail}
          onChange={handleChange}
          placeholder="Email"
          className="border p-2 rounded w-full mb-2"
          required
        />
        <input
          type="text"
          name="role"
          value={formData.role}
          onChange={handleChange}
          placeholder="Role"
          className="border p-2 rounded w-full mb-2"
          required
        />
        <input
          type="text"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          placeholder="Phone"
          className="border p-2 rounded w-full mb-2"
        />
        <input
          type="text"
          name="address"
          value={formData.address}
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
            onClick={() => setEditEmployee(null)}
          >
            Cancel
          </button>
          </div>
        </div>
        </form>
      </div>
      )}


      <table className="w-full border-separate border-spacing-y-2  ">
        <thead>
          <tr className="bg-gray-200 pb-2">
            <th className=" p-2">Image</th>
            <th className=" p-2">Name</th>
            <th className="">Email</th>
            <th className=" p-2">Role</th>
            <th className=" p-2">Phone</th>
            <th className=" p-2">Address</th>
            <th className=" p-2">Actions</th>
          </tr>
        </thead>
        <tbody >
          {employees.length > 0 ? (
            employees.map((employee) => (
              <tr key={employee._id} >
                <td><img className="w-12 h-12 object-cover rounded-md p-2" src={employee.image} alt={employee.supplierName} /></td>
                <td className=" p-2">{employee.empName}</td>
                <td className=" p-2">{employee.empEmail}</td>
                <td className=" p-2">{employee.role}</td>
                <td className=" p-2">{employee.phone}</td>
                <td className=" p-2">{employee.address}</td>
                <td className=" p-2 ">
                  <button
                    className=" text-green-400 pr-4"
                    onClick={() => handleEditClick(employee)}
                  >
                   <Pencil size="18"/>
                  </button>
                  <button
                    className="text-red-400"
                    onClick={() => deleteEmployee(employee._id)}
                  >
                    <X size="18"/>
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="6" className="text-center p-4">
                No employees found.
              </td>
            </tr>
          )}
        </tbody>
      </table>

      
    </div>
  );
};

export default EmployeeList;
