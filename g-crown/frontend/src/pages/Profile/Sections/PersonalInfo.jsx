import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../../api/axios";

import ProfilePic from "../../../assets/NewArrivalAssets/logos/ProfilePic.jpg";

const PersonalInfo = () => {
  const navigate = useNavigate();

  const [isUpdating, setIsUpdating] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  // ✅ USER STATE
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    contact: "",
    gender: "",
  });

  // ✅ FETCH PROFILE
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await api.get("/customer/profile/me");

        if (res.data?.user) {
          setFormData({
            firstName: res.data.user.firstName || "",
            lastName: res.data.user.lastName || "",
            email: res.data.user.email || "",
            contact: res.data.user.contact || "",
            gender: res.data.user.gender || "",
          });
        }
      } catch (err) {
        console.error("Profile fetch error:", err);
      }
    };

    fetchProfile();
  }, []);

  // ✅ INPUT CHANGE
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // ✅ UPDATE PROFILE
  const handleUpdate = async () => {
    try {
      setIsUpdating(true);

      await api.put("/customer/profile/update", {
        firstName: formData.firstName,
        lastName: formData.lastName,
        contact: formData.contact,
        gender: formData.gender,
      });

      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 3000);
    } catch (err) {
      console.error("Profile update error:", err);
      alert("Profile update failed ❌");
    } finally {
      setIsUpdating(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto font-sans relative">
      {/* Back to Home */}
      <button
        onClick={() => navigate("/")}
        className="absolute top-0 right-0 flex items-center gap-2 text-[#1B3022] hover:underline text-sm"
      >
        <span>←</span> Back to Home
      </button>

      {/* PROFILE IMAGE */}
      <div className="relative w-28 h-28 mb-6">
        <img
          src={ProfilePic}
          className="rounded-full w-full h-full object-cover border-2 border-white shadow-sm"
          alt="Profile"
        />
        <div className="absolute bottom-2 right-2 w-5 h-5 bg-[#1B3022] border-4 border-[#F9F4EA] rounded-full" />
      </div>

      {/* FORM */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-5 gap-y-5">
        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium text-gray-700">
            First Name*
          </label>
          <input
            name="firstName"
            value={formData.firstName}
            onChange={handleChange}
            className="p-3 border border-gray-200 rounded-sm bg-white"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium text-gray-700">
            Last Name*
          </label>
          <input
            name="lastName"
            value={formData.lastName}
            onChange={handleChange}
            className="p-3 border border-gray-200 rounded-sm bg-white"
          />
        </div>

        <div className="flex flex-col gap-2 col-span-full">
          <label className="text-sm font-medium text-gray-700">
            Email*
          </label>
          <input
            value={formData.email}
            readOnly
            className="p-3 border border-gray-200 rounded-sm bg-gray-100 cursor-not-allowed"
          />
        </div>

        <div className="flex flex-col gap-2 col-span-full">
          <label className="text-sm font-medium text-gray-700">
            Phone Number
          </label>
          <input
            name="contact"
            value={formData.contact}
            onChange={handleChange}
            className="p-3 border border-gray-200 rounded-sm bg-white"
          />
        </div>

        <div className="flex flex-col gap-2 col-span-full">
          <label className="text-sm font-medium text-gray-700">
            Gender
          </label>
          <select
            name="gender"
            value={formData.gender}
            onChange={handleChange}
            className="p-3 border border-gray-200 rounded-sm bg-white"
          >
            <option value="">Select</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>
        </div>
      </div>

      {/* ACTION BUTTON */}
      <div className="mt-8 flex items-center gap-4">
        <button
          onClick={handleUpdate}
          disabled={isUpdating}
          className={`px-12 py-4 text-sm rounded-sm ${
            showSuccess
              ? "bg-green-600 text-white"
              : "bg-[#1B3022] text-white hover:bg-[#2a4532]"
          }`}
        >
          {isUpdating
            ? "Updating..."
            : showSuccess
            ? "Changes Updated! ✓"
            : "Update Changes"}
        </button>

        {showSuccess && (
          <span className="text-green-600 text-sm">
            Profile synchronized successfully!
          </span>
        )}
      </div>
    </div>
  );
};

export default PersonalInfo;
