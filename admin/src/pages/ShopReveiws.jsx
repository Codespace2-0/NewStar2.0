import { useEffect, useState } from "react";
import axios from "axios";
import { jsPDF } from "jspdf";
import { autoTable } from "jspdf-autotable"; 
import { assets } from "../assets/assets";
import { Star, Trash2, Download, MessageSquareQuote } from "lucide-react";
import { toast } from "react-toastify";
import { addPdfLogo } from "../utils/pdf";

const ShopReveiws = () => {
    const [reviews, setReviews] = useState([]);
    const brandBlue = "#003366";
    const brandCream = "#F2EDE4";

    const fetchReviews = async () => {
        try {
            const response = await axios.get("http://localhost:5000/api/reviews/");
            setReviews(response.data.reverse()); // Show newest feedback first
        } catch (error) {
            toast.error("Failed to access sentiment data");
        }
    };

    useEffect(() => {
        fetchReviews();
    }, []);

    const handleDownload = () => {
        const doc = new jsPDF();
        addPdfLogo(doc, 10);

        doc.setFont("helvetica", "bold");
        doc.setFontSize(20);
        doc.setTextColor(0, 51, 102); // New Star Blue
        doc.text("Customer Feedback Report", 14, 25);
      
        const headers = [["Customer", "Feedback", "Rating", "Timestamp"]];
        const rows = reviews.map((rev) => [
            rev.user?.name.toUpperCase() || "ANONYMOUS",
            rev.comment,
            `${rev.rating} / 5`,
            new Date(rev.createdAt).toLocaleString()
        ]);
      
        autoTable(doc, {
            startY: 35,
            head: headers,
            body: rows,
            headStyles: { fillColor: [0, 51, 102] },
            styles: { fontSize: 9 }
        });
      
        doc.save("NewStar_Reviews_Report.pdf");
    };

    const deleteReview = async (id) => {
        if (window.confirm("Archive this customer feedback?")) {
            try {
                await axios.delete(`http://localhost:5000/api/reviews/${id}`);
                setReviews(reviews.filter((rev) => rev._id !== id));
                toast.success("Feedback successfully archived");
            } catch (error) {
                toast.error("Error processing archive request");
            }
        }
    };

    // Helper to render stars
    const renderStars = (rating) => {
        return (
            <div className="flex gap-0.5 justify-center">
                {[...Array(5)].map((_, i) => (
                    <Star 
                        key={i} 
                        size={12} 
                        fill={i < rating ? brandBlue : "none"} 
                        className={i < rating ? "text-[#003366]" : "text-gray-200"} 
                    />
                ))}
            </div>
        );
    };

    return (
        <div className="w-full">
            {/* --- Dashboard Header --- */}
            <div className="flex flex-col md:flex-row items-center justify-between mb-10 gap-6">
                <div>
                    <h2 className="text-xl font-bold text-gray-900 tracking-tight">Customer Sentiment</h2>
                    <p className="text-[10px] text-gray-500 uppercase tracking-[0.2em] mt-1">Public Reviews & Ratings</p>
                </div>
                <button
                    onClick={handleDownload}
                    className="flex items-center gap-2 px-6 py-2.5 text-white text-[10px] font-bold tracking-widest uppercase hover:bg-black transition-all shadow-lg shadow-[#003366]/20"
                    style={{ backgroundColor: brandBlue }}
                >
                    <Download size={14} />
                    Export Feedback PDF
                </button>
            </div>

            {/* --- Review Grid/Table --- */}
            <div className="bg-white border border-gray-100 rounded-sm overflow-hidden shadow-sm">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-[#FDFBF7] border-b border-gray-100">
                            <th className="p-5 text-[10px] font-bold tracking-widest uppercase text-gray-900">Reviewer</th>
                            <th className="p-5 text-[10px] font-bold tracking-widest uppercase text-gray-900">Message</th>
                            <th className="p-5 text-[10px] font-bold tracking-widest uppercase text-center text-gray-900">Rating</th>
                            <th className="p-5 text-[10px] font-bold tracking-widest uppercase text-center text-gray-900">Date</th>
                            <th className="p-5 text-[10px] font-bold tracking-widest uppercase text-center text-gray-900">Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {reviews.length > 0 ? (
                            reviews.map((rev) => (
                                <tr key={rev._id} className="border-b border-gray-50 last:border-0 hover:bg-[#F2EDE4]/30 transition-colors">
                                    <td className="p-5">
                                        <div className="flex items-center gap-3">
                                            <div className="w-8 h-8 rounded-full bg-[#F2EDE4] flex items-center justify-center">
                                                <span className="text-[10px] font-bold text-[#003366]">{rev.user?.name.charAt(0)}</span>
                                            </div>
                                            <p className="text-xs font-bold text-gray-900 uppercase tracking-tight">{rev.user?.name}</p>
                                        </div>
                                    </td>
                                    <td className="p-5">
                                        <div className="flex gap-2">
                                            <MessageSquareQuote size={14} className="text-gray-300 shrink-0" />
                                            <p className="text-xs text-gray-600 leading-relaxed italic">"{rev.comment}"</p>
                                        </div>
                                    </td>
                                    <td className="p-5 text-center">
                                        {renderStars(rev.rating)}
                                        <span className="text-[9px] font-bold text-[#003366] mt-1 block uppercase tracking-tighter">{rev.rating} / 5.0</span>
                                    </td>
                                    <td className="p-5 text-center text-[10px] font-medium text-gray-500 uppercase tracking-widest">
                                        {new Date(rev.createdAt).toLocaleDateString()}
                                    </td>
                                    <td className="p-5 text-center">
                                        <button
                                            onClick={() => deleteReview(rev._id)}
                                            className="p-2 text-red-500 hover:bg-red-50 rounded-full transition-colors inline-flex items-center justify-center"
                                        >
                                            <Trash2 size={16} />
                                        </button>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="5" className="text-center p-20 text-gray-400 italic font-serif">
                                    No customer feedback has been archived yet.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export default ShopReveiws;
