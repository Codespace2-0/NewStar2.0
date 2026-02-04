import { useEffect, useState } from "react";
import axios from "axios";
import { assets } from "../assets/assets";
import { useNavigate } from "react-router-dom";
import { toast } from 'react-toastify';


const ProfilePage = () => {
  const [user, setUser] = useState(null);
  const navigate=useNavigate();

  const [isEditing, setIsEditing] = useState(false);
  const [updatedUser, setUpdatedUser] = useState({
    name: "",
    email: "",
    address: "",
    phone: ""
  });

  const handleChange = (e) => {
    setUpdatedUser({ ...updatedUser, [e.target.name]: e.target.value });
  };

  const handleClick=()=>{
    navigate("/");
  }

  const handlemultipleaction=()=>{
    handleClick();
    handleDelete();
  }

  useEffect(() => {
    getActiveUser();
  }, []);

  // get current user  from backend
  const getActiveUser = async () => {
    try {

      const usertoken=localStorage.getItem("token");
      const response = await axios.get("http://localhost:5000/api/users/active",
        {
          headers: {
            Authorization: `Bearer ${usertoken}`,
          },
        }
      );
      setUser(response.data);
      setUpdatedUser({
        name: response.data.name,
        email: response.data.email,
        address: response.data.address,
        phone: response.data.phone
      });
    } catch (error) {
      console.error("Error fetching user data", error);
    }
  };

  // Handle delete user
  const handleDelete = async () => {
    if (!user) return;
    try {
      await axios.delete(`http://localhost:5000/api/users/${user._id}`);
      toast.info("User Deleted Successfully");
      localStorage.removeItem("userId");
      localStorage.removeItem("userName");
      localStorage.removeItem("token");
      setUser(null); // Clear user data after deletion
    } catch (error) {
      console.error("Error deleting user", error);
      alert("Failed to delete user.");
    }
  };

  //Update User Functionality
  const handleUpdate = async () => {
    try {
      const usertoken = localStorage.getItem("token");
      const response = await axios.put(`http://localhost:5000/api/users/update/${user._id}`, updatedUser, {
        headers: {
          Authorization: `Bearer ${usertoken}`,
        },
      });
      toast.success("Profile Updated Successfully");
      setUser(response.data);
      setIsEditing(false);
    } catch (error) {
      console.error("Error updating user", error);
      toast.error("Failed to update profile.");
    }
  };

  if (!user) return <p>Loading...</p>;

  return (
    <div className="max-w-4xl p-20 mx-auto bg-[#F3F9FA] dark:bg-[#0e0e18] rounded-lg  mt-20 mb-10">
      <div className="flex flex-col items-center p-5 text-white bg-green-500 rounded-t-lg sm:flex-row">
        <div className="w-32 h-32 mb-4 mr-6 overflow-hidden rounded-full sm:mb-0 sm:mt-4">
          <img src={assets.hero_img} alt="Profile" className="object-cover w-full h-full" />
        </div>
        <div className="text-center sm:text-left">
          <h2 className="text-4xl font-semibold">Welcome Back<br/> <span className="text-blue-950">Mr.{user.name}</span></h2>
        </div>
      </div>

      <div className="p-6 bg-white rounded-b-lg">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="block font-semibold">Full Name</label>
            <input 
              type="text"
              name="name"
              value={isEditing ? updatedUser.name : user.name}
              onChange={handleChange}
              className="w-full p-2 border rounded-lg"
              readOnly={!isEditing}
            />
          </div>
          <div>
            <label className="block font-semibold">User Email</label>
            <input 
               type="text"
               name="email"
               value={isEditing ? updatedUser.email : user.email}
               onChange={handleChange}
               className="w-full p-2 border rounded-lg"
               readOnly={!isEditing}
            />
          </div>
          <div>
            <label className="block font-semibold">Address</label>
            <input 
             type="text"
             name="address"
             value={isEditing ? updatedUser.address : user.address}
             onChange={handleChange}
             className="w-full p-2 border rounded-lg"
             readOnly={!isEditing}
            />
          </div>
          <div>
            <label className="block font-semibold">Contact No</label>
            <input
               type="text"
               name="phone"
               value={isEditing ? updatedUser.phone : user.phone}
               onChange={handleChange}
               className="w-full p-2 border rounded-lg"
               readOnly={!isEditing} 
             />
          </div>
        </div>

        <div className="flex justify-between mt-4">
          <button className="px-4 py-2 text-white bg-red-500 rounded-lg" onClick={handlemultipleaction}>
            Delete Profile
          </button>
          {isEditing ? (
            <div className="flex space-x-4">
            <button className="px-4 py-2 text-white bg-blue-500 rounded-lg" onClick={() => setIsEditing(false)}>
              Cancel
            </button>
            <button className="px-4 py-2 text-white bg-green-500 rounded-lg" onClick={handleUpdate}>
              Save Changes
            </button>
            
            </div>
            ) : (
            <button className="px-4 py-2 text-white bg-yellow-500 rounded-lg" onClick={() => setIsEditing(true)}>
              Edit Profile
            </button>
            )}
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
