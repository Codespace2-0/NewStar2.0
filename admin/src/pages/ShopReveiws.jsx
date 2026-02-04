import { useEffect, useState } from "react";
import axios from "axios";
import jsPDF from "jspdf";
import { autoTable } from "jspdf-autotable"; 
import { assets } from "../assets/assets";

const ShopReveiws = () => {
    const [reviews, setReviews] = useState([]);

    const fetchReviews = async () => {
        try {
        const response = await axios.get("http://localhost:5000/api/reviews/");
        setReviews(response.data);
        } catch (error) {
        console.error("Error fetching reviews:", error);
        }
    };

    useEffect(() => {
        fetchReviews();
      }, []);

    const handleDownload = () => {
        const doc = new jsPDF();
    
        const xPosition = doc.internal.pageSize.width - 50; // X position (Right-aligned)
        const yPosition = 5; // Y position (Top of the page)
        const imageWidth = 40; // Image width
        const imageHeight = 20; // Image height
        
        doc.addImage(assets.logo, 'PNG', xPosition, yPosition, imageWidth, imageHeight);
    
        doc.setFontSize(18);
        doc.text("Shop Review List", 14, 20);
      
        const headers = [["Name", "Message", "Rating", "Reviewed On"]];
        const rows = reviews.map((rev) => {
           
        const createdAt = new Date(rev.createdAt);
        const date = createdAt.toLocaleDateString(); // Get the date part
        const time = createdAt.toLocaleTimeString(); // Get the time part
            
        return[
          rev.user.name,
          rev.comment,
          rev.rating,
          `${date}\n${time}`
        ]
        });
      
        autoTable(doc,{
          startY: 30,
          head: headers,
          body: rows,
        });
      
        doc.save("Shop_Reviews.pdf");
      };

      const deleteReview = async (id) => {
        try {
          await axios.delete(`http://localhost:5000/api/reviews/${id}`);
          setReviews(reviews.filter((rev) => rev._id !== id));
        } catch (error) {
          console.error("Error deleting employee:", error);
        }
      };

  return (
    <div className="container mx-auto p-4">
      
      <div className="flex items-center justify-between mb-2">
      <h2 className="text-2xl font-bold mb-4">Shop Review List</h2>
      <button
        onClick={handleDownload}
        className="px-4 py-2 bg-blue-600 text-white rounded mb-4"
      >
        Download as PDF
      </button>
      </div>
      <table className="w-full border-collapse border border-gray-300">
        <thead>
          <tr className="bg-gray-200">
            <th className="border border-gray-300 p-2">Name</th>
            <th className="border border-gray-300 p-2">Review Message</th>
            <th className="border border-gray-300 p-2">Rating</th>
            <th className="border border-gray-300 p-2">Date Reviewed</th>
            <th className="border border-gray-300 p-2">Action</th>
          </tr>
        </thead>
        <tbody>
          {reviews.length > 0 ? (
            reviews.map((rev) => (
              <tr key={rev._id} className="border border-gray-300">
                <td className="border border-gray-300 p-2">{rev.user.name}</td>
                <td className="border border-gray-300 p-2">{rev.comment}</td>
                <td className="border border-gray-300 p-2 text-center">{rev.rating}</td>
                <td className="border border-gray-300 p-2 text-center">{new Date(rev.createdAt).toLocaleDateString()}</td>
                <td className="border border-gray-300 p-2 text-center">
                  <button
                    className="bg-red-500 text-white px-2 py-1 rounded"
                    onClick={() => deleteReview(rev._id)}
                  >
                    Delete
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
}

export default ShopReveiws