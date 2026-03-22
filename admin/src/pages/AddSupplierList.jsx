import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { backendUrl } from "../App";
import { jsPDF } from "jspdf";
import { autoTable } from "jspdf-autotable";
import { assets } from "../assets/assets";
import { Pencil, Trash2, Download, Briefcase } from "lucide-react";
import { addPdfLogo } from "../utils/pdf";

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

  const brandBlue = "#003366";
  const brandCream = "#F2EDE4";

  const fetchSuppliers = async () => {
    try {
      const response = await axios.get(`${backendUrl}/api/suppliers/all`);
      if (response.data.success) {
        // If using the wrapped object approach:
        setSuppliers(response.data.suppliers.reverse());
      } else if (Array.isArray(response.data)) {
        // If your backend still sends the raw array:
        setSuppliers(response.data.reverse());
      }
    } catch (error) {
      toast.error("Registry access failed: " + error.message);
    }
  };

  const handleDelete = async (id) => {
    if (
      window.confirm("Are you sure you want to terminate this partner record?")
    ) {
      try {
        await axios.delete(`${backendUrl}/api/suppliers/${id}`);
        toast.success("Partner record removed");
        setSuppliers(suppliers.filter((supplier) => supplier._id !== id));
      } catch (error) {
        toast.error("Deletion failed");
      }
    }
  };

  useEffect(() => {
    fetchSuppliers();
  }, []);

  const handleDownload = () => {
    const doc = new jsPDF();
    addPdfLogo(doc, 10);

    doc.setFont("helvetica", "bold");
    doc.setFontSize(20);
    doc.setTextColor(0, 51, 102); // New Star Blue
    doc.text("Official Supplier Registry", 14, 25);

    const headers = [
      [
        "Partner Name",
        "Email",
        "Classification",
        "Contact",
        "Address",
        "Archived On",
      ],
    ];
    const rows = suppliers.map((sup) => [
      sup.supplierName.toUpperCase(),
      sup.supplierEmail,
      sup.supplierType,
      sup.supplierNumber,
      sup.supplierAddress,
      new Date(sup.createdAt).toLocaleDateString(),
    ]);

    autoTable(doc, {
      startY: 35,
      head: headers,
      body: rows,
      headStyles: { fillColor: [0, 51, 102] },
      styles: { fontSize: 8 },
    });

    doc.save("NewStar_Suppliers.pdf");
  };

  const handleEditClick = (supplier) => {
    setEditSupplier(supplier._id);
    setFormData({
      supName: supplier.supplierName,
      supEmail: supplier.supplierEmail,
      supAddress: supplier.supplierAddress,
      supPhone: supplier.supplierNumber,
      supType: supplier.supplierType,
    });
    setPreview(supplier.image);
    setImage(null);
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
    if (image instanceof File) Data.append("image", image);
    else Data.append("image", preview);

    try {
      await axios.put(
        `http://localhost:5000/api/suppliers/${editSupplier}`,
        Data,
      );
      toast.success("Partner data updated");
      setEditSupplier(null);
      fetchSuppliers();
    } catch (error) {
      toast.error("Update failed");
    }
  };

  return (
    <div className="w-full">
      {/* --- Page Header --- */}
      <div className="flex flex-col md:flex-row items-center justify-between mb-10 gap-6">
        <div>
          <h2 className="text-xl font-bold text-gray-900 tracking-tight">
            Supplier Directory
          </h2>
          <p className="text-[10px] text-gray-500 uppercase tracking-[0.2em] mt-1">
            Supply Chain & Logistic Partners
          </p>
        </div>
        <button
          onClick={handleDownload}
          className="flex items-center gap-2 px-6 py-2.5 text-white text-[10px] font-bold tracking-widest uppercase hover:bg-black transition-all shadow-lg"
          style={{ backgroundColor: brandBlue }}
        >
          <Download size={14} />
          Export Partner PDF
        </button>
      </div>

      {/* --- Edit Partner Overlay/Form --- */}
      {editSupplier && (
        <div className="mb-12 p-8 bg-[#FDFBF7] border border-gray-100 rounded-sm animate-fadeIn">
          <h3
            className="text-xs font-bold tracking-[0.3em] uppercase mb-8"
            style={{ color: brandBlue }}
          >
            Update Partner Agreement
          </h3>

          <form
            onSubmit={handleUpdate}
            className="flex flex-col lg:flex-row gap-10"
          >
            <div className="flex flex-col items-center">
              <label htmlFor="image" className="cursor-pointer group">
                <img
                  src={preview || assets.upload_area}
                  className="w-32 h-32 object-cover rounded-sm border-2 border-dashed border-gray-200 group-hover:border-[#003366] transition-all"
                  alt="Supplier"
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

            <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                type="text"
                name="supName"
                value={formData.supName}
                onChange={handleChange}
                placeholder="PARTNER NAME"
                className="border-b border-gray-200 py-2 outline-none focus:border-[#003366] text-sm font-bold"
                required
              />
              <input
                type="email"
                name="supEmail"
                value={formData.supEmail}
                onChange={handleChange}
                placeholder="EMAIL"
                className="border-b border-gray-200 py-2 outline-none focus:border-[#003366] text-sm"
                required
              />
              <input
                type="text"
                name="supPhone"
                value={formData.supPhone}
                onChange={handleChange}
                placeholder="HOTLINE"
                className="border-b border-gray-200 py-2 outline-none focus:border-[#003366] text-sm"
                required
              />
              <input
                type="text"
                name="supType"
                value={formData.supType}
                onChange={handleChange}
                placeholder="CLASSIFICATION"
                className="border-b border-gray-200 py-2 outline-none focus:border-[#003366] text-sm"
                required
              />
              <input
                type="text"
                name="supAddress"
                value={formData.supAddress}
                onChange={handleChange}
                placeholder="HEADQUARTERS ADDRESS"
                className="border-b border-gray-200 py-2 outline-none focus:border-[#003366] text-sm md:col-span-2"
                required
              />

              <div className="flex gap-4 mt-6">
                <button
                  type="submit"
                  className="px-10 py-3 bg-[#003366] text-white text-[10px] font-bold tracking-widest uppercase hover:bg-black transition-all"
                >
                  Archive Changes
                </button>
                <button
                  type="button"
                  onClick={() => setEditSupplier(null)}
                  className="px-10 py-3 border border-gray-200 text-gray-400 text-[10px] font-bold tracking-widest uppercase"
                >
                  Cancel
                </button>
              </div>
            </div>
          </form>
        </div>
      )}

      {/* --- Partner Inventory Table --- */}
      <div className="bg-white border border-gray-100 rounded-sm overflow-hidden shadow-sm">
        <div className="hidden md:grid grid-cols-[1fr_2.5fr_2fr_1fr_1.2fr] items-center py-4 px-6 bg-[#FDFBF7] border-b border-gray-100">
          <b className="text-[10px] tracking-widest uppercase text-gray-900">
            Logo
          </b>
          <b className="text-[10px] tracking-widest uppercase text-gray-900">
            Company Name
          </b>
          <b className="text-[10px] tracking-widest uppercase text-gray-900">
            Contact Details
          </b>
          <b className="text-[10px] tracking-widest uppercase text-gray-900">
            Status
          </b>
          <b className="text-[10px] tracking-widest uppercase text-center text-gray-900">
            Action
          </b>
        </div>

        <div className="flex flex-col">
          {suppliers.length > 0 ? (
            suppliers.map((supplier) => (
              <div
                className="grid grid-cols-1 md:grid-cols-[1fr_2.5fr_2fr_1fr_1.2fr] items-center gap-4 py-6 px-6 border-b border-gray-50 last:border-0 hover:bg-[#F2EDE4]/20 transition-colors"
                key={supplier._id}
              >
                <img
                  className="w-14 h-14 object-cover rounded-sm border border-gray-100"
                  src={supplier.image}
                  alt=""
                />

                <div>
                  <p className="font-bold text-gray-900 text-sm uppercase tracking-tight">
                    {supplier.supplierName}
                  </p>
                  <p className="text-[9px] text-gray-400 font-bold uppercase mt-1">
                    {supplier.supplierAddress}
                  </p>
                </div>

                <div className="text-[11px] text-gray-600">
                  <p className="font-medium">{supplier.supplierEmail}</p>
                  <p>{supplier.supplierNumber}</p>
                </div>

                <div>
                  <span className="px-3 py-1 bg-[#FDFBF7] border border-gray-200 rounded-full text-[9px] font-bold text-[#003366] uppercase">
                    {supplier.supplierType}
                  </span>
                </div>

                <div className="flex justify-end md:justify-center gap-4">
                  <button
                    onClick={() => handleEditClick(supplier)}
                    className="p-2 text-blue-600 hover:bg-blue-50 rounded-full transition-colors"
                  >
                    <Pencil size={16} />
                  </button>
                  <button
                    onClick={() => handleDelete(supplier._id)}
                    className="p-2 text-red-500 hover:bg-red-50 rounded-full transition-colors"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="py-20 text-center text-gray-400 italic font-serif">
              No partners registered in the supply chain.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SupplierList;
