import axios from "axios";
import { useState, useEffect } from "react";
import { jsPDF } from "jspdf";
import { autoTable } from "jspdf-autotable"; 
import { assets } from "../assets/assets";
import { Download, Trash2, Users } from "lucide-react";
import { toast } from "react-toastify";
import { addPdfLogo } from "../utils/pdf";

const UserList = () => {
    const [users, setUsers] = useState([]);
    const brandBlue = "#003366";
    const brandCream = "#F2EDE4";

    const getUsers = async () => {
        try {
            const response = await axios.get("http://localhost:5000/api/users/fetch");
            // Reverse to show newest members first
            setUsers(response.data.reverse());
        } catch (error) {
            toast.error("Access denied to secure user data");
        }
    };

    useEffect(() => {
        getUsers();
    }, []);

    const handleDownload = () => {
        const doc = new jsPDF();
        addPdfLogo(doc, 10);

        doc.setFont("helvetica", "bold");
        doc.setFontSize(20);
        doc.setTextColor(0, 51, 102); // New Star Blue
        doc.text("Registered Client Registry", 14, 25);
      
        const headers = [["Client Name", "Email", "Delivery Address", "Contact No", "Date Joined"]];
        const rows = users.map((user) => [
            user.name.toUpperCase(),
            user.email,
            user.address || "N/A",
            user.phone || "N/A",
            new Date(user.createdAt).toLocaleDateString()
        ]);
      
        autoTable(doc, {
            startY: 35,
            head: headers,
            body: rows,
            headStyles: { fillColor: [0, 51, 102] },
            styles: { fontSize: 9 }
        });
      
        doc.save("NewStar_Client_List.pdf");
    };

    const DeleteUser = async (id) => {
        if (window.confirm("Are you sure you want to revoke this user's access?")) {
            try {
                await axios.delete(`http://localhost:5000/api/users/${id}`);
                setUsers(users.filter((user) => user._id !== id));
                toast.success("Client account successfully deactivated");
            } catch (error) {
                toast.error("Error processing deactivation request");
            }
        }
    };

    return (
        <div className="w-full">
            {/* --- Dashboard Header --- */}
            <div className="flex flex-col md:flex-row items-center justify-between mb-10 gap-6">
                <div>
                    <h2 className="text-xl font-bold text-gray-900 tracking-tight">Client Registry</h2>
                    <p className="text-[10px] text-gray-500 uppercase tracking-[0.2em] mt-1">Customer Relationship Management</p>
                </div>
                <button
                    onClick={handleDownload}
                    className="flex items-center gap-2 px-6 py-2.5 text-white text-[10px] font-bold tracking-widest uppercase hover:bg-black transition-all shadow-lg"
                    style={{ backgroundColor: brandBlue }}
                >
                    <Download size={14} />
                    Export Client PDF
                </button>
            </div>

            {/* --- Client Table --- */}
            <div className="bg-white border border-gray-100 rounded-sm overflow-hidden shadow-sm">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-[#FDFBF7] border-b border-gray-100">
                            <th className="p-4 text-[10px] font-bold tracking-widest uppercase text-gray-900">Name</th>
                            <th className="p-4 text-[10px] font-bold tracking-widest uppercase text-gray-900">Contact Details</th>
                            <th className="p-4 text-[10px] font-bold tracking-widest uppercase text-gray-900">Home Address</th>
                            <th className="p-4 text-[10px] font-bold tracking-widest uppercase text-center text-gray-900">Registration Date</th>
                            <th className="p-4 text-[10px] font-bold tracking-widest uppercase text-center text-gray-900">Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.length > 0 ? (
                            users.map((user) => (
                                <tr key={user._id} className="border-b border-gray-50 last:border-0 hover:bg-[#F2EDE4]/30 transition-colors">
                                    <td className="p-4">
                                        <div className="flex items-center gap-3">
                                            <div className="w-8 h-8 rounded-full bg-[#003366] text-white flex items-center justify-center text-[10px] font-bold">
                                                {user.name.charAt(0).toUpperCase()}
                                            </div>
                                            <p className="text-xs font-bold text-gray-900 uppercase tracking-tight">{user.name}</p>
                                        </div>
                                    </td>
                                    <td className="p-4">
                                        <p className="text-[11px] font-medium text-gray-800">{user.email}</p>
                                        <p className="text-[10px] text-gray-400 mt-0.5">{user.phone || "No Contact"}</p>
                                    </td>
                                    <td className="p-4 text-xs text-gray-600 max-w-[200px] truncate">
                                        {user.address || <span className="italic text-gray-300">Not Provided</span>}
                                    </td>
                                    <td className="p-4 text-center text-xs font-medium text-gray-700">
                                        {new Date(user.createdAt).toLocaleDateString()}
                                    </td>
                                    <td className="p-4 text-center">
                                        <button
                                            onClick={() => DeleteUser(user._id)}
                                            className="p-2 text-red-500 hover:bg-red-50 rounded-full transition-colors inline-flex items-center justify-center"
                                        >
                                            <Trash2 size={16} />
                                        </button>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="5" className="text-center p-16 text-gray-400 italic font-serif">
                                    No clients found in the registry.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            {/* Total Footer */}
            <div className="mt-6 flex justify-end">
                <p className="text-[10px] font-bold tracking-widest text-gray-400 uppercase">
                    Total Registered Members: <span className="text-[#003366]">{users.length}</span>
                </p>
            </div>
        </div>
    );
}

export default UserList;
