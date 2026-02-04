import axios  from "axios";
import { useState,useEffect} from "react";
import jsPDF from "jspdf";
import { autoTable } from "jspdf-autotable"; 
import { assets } from "../assets/assets";

const UserList = () => {

    const [users,setUsers]=useState([]);

    const getUsers = async () => {
        try {
          const response = await axios.get("http://localhost:5000/api/users/fetch");
          setUsers(response.data);
        } catch (error) {
          console.error("Error fetching user data", error);
        }
      };

    useEffect(() => {
        getUsers();
    }, []);

    const handleDownload = () => {
            const doc = new jsPDF();
        
            const xPosition = doc.internal.pageSize.width - 50; // X position (Right-aligned)
            const yPosition = 5; // Y position (Top of the page)
            const imageWidth = 40; // Image width
            const imageHeight = 20; // Image height
            
            doc.addImage(assets.logo, 'PNG', xPosition, yPosition, imageWidth, imageHeight);
        
            doc.setFontSize(18);
            doc.text("User's List", 14, 20);
          
            const headers = [["User Name", "Email", "Address", "Contact No","Date Joined"]];
            const rows = users.map((user) => {
            
            const createdAt = new Date(user.createdAt);
            const date = createdAt.toLocaleDateString(); // Get the date part
            const time = createdAt.toLocaleTimeString(); // Get the time part
                
            return[
              user.name,
              user.email,
              user.address,
              user.phone,
              `${date}\n${time}`
            ]});
          
            autoTable(doc,{
              startY: 30,
              head: headers,
              body: rows,
            });
          
            doc.save("User_Details.pdf");
        };

        const DeleteUser = async (id) => {
            try {
              await axios.delete(`http://localhost:5000/api/users/${id}`);
        
              // Remove the deleted review from the state
              setUsers(users.filter((user) => user._id !== id));
            } catch (error) {
              console.error("Error deleting User:", error);
            }
          };

    return (
        <div className="container mx-auto p-4">
          
          <div className="flex items-center justify-between mb-2">
          <h2 className="text-2xl font-bold mb-4">Registered Users List</h2>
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
                <th className="border border-gray-300 p-2">User Name</th>
                <th className="border border-gray-300 p-2">User Email</th>
                <th className="border border-gray-300 p-2">User Address</th>
                <th className="border border-gray-300 p-2">User Phone No.</th>
                <th className="border border-gray-300 p-2">Date Registered</th>
                <th className="border border-gray-300 p-2">Action</th>
              </tr>
            </thead>
            <tbody>
              {users.length > 0 ? (
                users.map((user) => (
                  <tr key={user._id} className="border border-gray-300">
                    <td className="border border-gray-300 p-2">{user.name}</td>
                    <td className="border border-gray-300 p-2">{user.email}</td>
                    <td className="border border-gray-300 p-2 text-center">{user.address}</td>
                    <td className="border border-gray-300 p-2 text-center">{user.phone}</td>
                    <td className="border border-gray-300 p-2 text-center">{new Date(user.createdAt).toLocaleDateString()}</td>
                    <td className="border border-gray-300 p-2 text-center">
                      <button
                        className="bg-red-500 text-white px-2 py-1 rounded"
                        onClick={() => DeleteUser(user._id)}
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

export default UserList