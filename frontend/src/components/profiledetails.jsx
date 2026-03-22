import React, { useEffect, useState } from "react";
import axios from "axios";
import { assets } from "../assets/assets";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { motion } from "framer-motion";
import Title from "../components/Title";

const ProfilePage = () => {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  const brandBlue = "#003366";
  const maisonetteCream = "#F2EDE4";

  const [isEditing, setIsEditing] = useState(false);
  const [updatedUser, setUpdatedUser] = useState({
    name: "",
    email: "",
    address: "",
    phone: "",
  });

  const handleChange = (e) => {
    setUpdatedUser({ ...updatedUser, [e.target.name]: e.target.value });
  };

  const handleDelete = async () => {
    if (
      !window.confirm(
        "Are you sure you want to delete your account? This cannot be undone.",
      )
    )
      return;
    try {
      await axios.delete(`http://localhost:5000/api/users/${user._id}`);
      toast.info("Account Closed Successfully");
      localStorage.clear();
      setUser(null);
      navigate("/");
    } catch (error) {
      toast.error("Failed to delete user.");
    }
  };

  const getActiveUser = async () => {
    try {
      const usertoken = localStorage.getItem("token");
      const response = await axios.get(
        "http://localhost:5000/api/users/active",
        {
          headers: { Authorization: `Bearer ${usertoken}` },
        },
      );
      setUser(response.data);
      setUpdatedUser({
        name: response.data.name,
        email: response.data.email,
        address: response.data.address,
        phone: response.data.phone,
      });
    } catch (error) {
      console.error("Error fetching user data", error);
    }
  };

  const handleUpdate = async () => {
    try {
      const usertoken = localStorage.getItem("token");
      const response = await axios.put(
        `http://localhost:5000/api/users/update/${user._id}`,
        updatedUser,
        {
          headers: { Authorization: `Bearer ${usertoken}` },
        },
      );
      toast.success("Profile Updated Successfully");
      setUser(response.data);
      setIsEditing(false);
    } catch (error) {
      toast.error("Failed to update profile.");
    }
  };

  useEffect(() => {
    getActiveUser();
  }, []);

  if (!user)
    return (
      <div className="flex justify-center items-center min-h-[60vh]">
        <div
          className="animate-spin rounded-full h-8 w-8 border-b-2"
          style={{ borderColor: brandBlue }}
        ></div>
      </div>
    );

  return (
    <div className="px-4 sm:px-[5vw] md:px-[7vw] lg:px-[10vw] pt-10 pb-20">
      {/* Header Section */}
      <div className="text-3xl text-center py-10">
        <Title text1={"ACCOUNT"} text2={"PROFILE"} />
        <p
          className="text-sm font-serif italic mt-2"
          style={{ color: brandBlue }}
        >
          Manage your personal information and preferences
        </p>
      </div>

      <div className="max-w-4xl mx-auto flex flex-col md:flex-row gap-12 items-start">
        {/* Left Side: Profile Image/Header */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="w-full md:w-1/3 flex flex-col items-center"
        >
          <div className="relative group">
            <div className="absolute -top-2 -left-2 w-full h-full bg-[#F2EDE4] rounded-sm -z-10"></div>
            <img
              src={assets.hero_img}
              alt="Profile"
              className="w-48 h-48 object-cover rounded-sm shadow-sm border border-gray-100"
            />
          </div>
          <h2 className="mt-6 text-xl font-medium text-gray-800 uppercase tracking-widest text-center">
            {user.name}
          </h2>
          <p className="text-gray-500 text-sm italic">{user.email}</p>
        </motion.div>

        {/* Right Side: Form Details */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="w-full md:w-2/3 bg-[#FDFBF7] p-8 rounded-sm border border-gray-100 shadow-sm"
        >
          <div className="grid grid-cols-1 gap-6">
            {[
              {
                label: "Full Name",
                name: "name",
                value: isEditing ? updatedUser.name : user.name,
              },
              {
                label: "Email Address",
                name: "email",
                value: isEditing ? updatedUser.email : user.email,
              },
              {
                label: "Physical Address",
                name: "address",
                value: isEditing ? updatedUser.address : user.address,
              },
              {
                label: "Phone Number",
                name: "phone",
                value: isEditing ? updatedUser.phone : user.phone,
              },
            ].map((field) => (
              <div key={field.name} className="flex flex-col gap-1">
                <label
                  className="text-[10px] uppercase tracking-[0.2em] font-bold"
                  style={{ color: brandBlue }}
                >
                  {field.label}
                </label>
                <input
                  type="text"
                  name={field.name}
                  value={field.value}
                  onChange={handleChange}
                  readOnly={!isEditing}
                  className={`w-full p-3 text-sm transition-all duration-300 outline-none border-b ${
                    isEditing
                      ? "border-gray-400 bg-white"
                      : "border-transparent bg-transparent text-gray-600"
                  }`}
                />
              </div>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row justify-between items-center mt-12 gap-4">
            <button
              onClick={handleDelete}
              className="text-[10px] uppercase tracking-widest text-red-400 hover:text-red-600 underline transition"
            >
              Close My Account
            </button>

            <div className="flex gap-4 w-full sm:w-auto">
              {isEditing ? (
                <>
                  <button
                    className="flex-1 px-8 py-3 text-xs uppercase tracking-widest border border-gray-200 hover:bg-white transition"
                    onClick={() => setIsEditing(false)}
                  >
                    Cancel
                  </button>
                  <button
                    className="flex-1 px-8 py-3 text-xs uppercase tracking-widest text-white transition hover:opacity-90"
                    style={{ backgroundColor: brandBlue }}
                    onClick={handleUpdate}
                  >
                    Save Changes
                  </button>
                </>
              ) : (
                <button
                  className="w-full sm:w-auto px-12 py-3 text-xs uppercase tracking-widest text-white transition hover:opacity-90"
                  style={{ backgroundColor: brandBlue }}
                  onClick={() => setIsEditing(true)}
                >
                  Edit Profile
                </button>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default ProfilePage;
