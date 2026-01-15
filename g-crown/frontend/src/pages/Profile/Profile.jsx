import React, { useState, useMemo, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import api from "../../api/axios";

import ProfileSidebar from "../../components/Profile/ProfileSide.jsx";
import PersonalInfo from "./Sections/PersonalInfo";
import MyOrders from "./Sections/MyOrders";
import Address from "./Sections/Address";
import Payment from "./Sections/Payment";
import Password from "./Sections/Password";
import FeatureCard from "../../components/common/FeatureCard";

import shippingIcon from "../../assets/NewArrivalAssets/logos/la_shipping-fast.png";
import paymentIcon from "../../assets/NewArrivalAssets/logos/fluent_payment-32-regular.png";
import supportIcon from "../../assets/NewArrivalAssets/logos/streamline-plump_customer-support-7.png";
import { axiosPostService } from "../../services/axios.js";

const Profile = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("profile");

  // ✅ REAL USER STATE
  const [user, setUser] = useState(null);

  // ✅ FETCH LOGGED-IN USER PROFILE (TOKEN VIA INTERCEPTOR)
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await api.get("/customer/profile/me");
        setUser(res.data.user);
      } catch (err) {
        console.error("Profile fetch error", err);
        navigate("/signin");
      }
    };

    fetchProfile();
  }, [navigate]);

  // ✅ LOGOUT HANDLER (API + CLEANUP)
  const handleLogout = async () => {
    try {
      await axiosPostService("/customer/auth/signout", {});
    } catch (err) {
      console.warn("Logout API failed, continuing cleanup");
    } finally {
      localStorage.removeItem("token");
      navigate("/signin");
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  // TAB CONTENT
  const TabContent = useMemo(() => {
    switch (activeTab) {
      case "profile":
        return <PersonalInfo />;
      case "orders":
        return <MyOrders />;
      case "address":
        return <Address />;
      case "payment":
        return <Payment />;
      case "password":
        return <Password />;
      case "logout":
        return (
          <LogoutView
            onConfirm={handleLogout}
            onCancel={() => setActiveTab("profile")}
          />
        );
      default:
        return <PersonalInfo />;
    }
  }, [activeTab]);

  return (
    <main className="min-h-screen bg-[#FFF9E9]">
      <div className="max-w-[1440px] mx-auto flex flex-col lg:flex-row p-5 lg:p-10 gap-8 lg:gap-12">
        {/* SIDEBAR */}
        <aside className="w-full lg:w-[280px] shrink-0 lg:sticky lg:top-24 h-fit">
          <ProfileSidebar
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            user={user}
          />
        </aside>

        {/* CONTENT */}
        <section className="flex-1 min-h-[600px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.2 }}
            >
              {TabContent}
            </motion.div>
          </AnimatePresence>
        </section>
      </div>

      <FeatureSection />
    </main>
  );
};

/* ================= LOGOUT VIEW ================= */

const LogoutView = ({ onConfirm, onCancel }) => {
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const handleConfirm = () => {
    setIsLoggingOut(true);
    setTimeout(() => {
      onConfirm();
    }, 1200);
  };

  return (
    <div className="relative">
      <AnimatePresence>
        {isLoggingOut && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[999] bg-[#1B3022] flex items-center justify-center text-white"
          >
            <div className="text-center">
              <div className="w-12 h-12 border-4 border-[#B38B59]/30 border-t-[#B38B59] rounded-full animate-spin mx-auto mb-6" />
              <h2 className="text-2xl uppercase tracking-widest">
                Securing Session
              </h2>
              <p className="text-[#B38B59] mt-2 italic">
                Clearing your data...
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        className="font-serif max-w-md"
      >
        <h2 className="text-3xl font-medium text-[#1B3022] mb-2">
          Logout
        </h2>
        <p className="text-[#B38B59] mb-8 italic text-lg">
          Are you sure you want to logout?
        </p>

        <div className="flex gap-4">
          <button
            onClick={handleConfirm}
            disabled={isLoggingOut}
            className="bg-[#1B3022] text-white px-10 py-3 hover:bg-black"
          >
            YES, LOGOUT
          </button>

          <button
            onClick={onCancel}
            disabled={isLoggingOut}
            className="border border-[#1B3022] px-10 py-3 hover:bg-[#1B3022] hover:text-white"
          >
            CANCEL
          </button>
        </div>
      </motion.div>
    </div>
  );
};

/* ================= FEATURE SECTION ================= */

const FeatureSection = () => (
  <section className="bg-[#FFF9E9] px-6 py-20 border-t border-[#E5DDCC]/50">
    <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
      <FeatureCard
        icon={shippingIcon}
        title="Free Shipping"
        description="Free Shipping for Order above ₹ 2,000"
      />
      <FeatureCard
        icon={paymentIcon}
        title="Flexible Payment"
        description="Multiple Secure payment Options"
      />
      <FeatureCard
        icon={supportIcon}
        title="24x7 Support"
        description="We Support online all days"
      />
    </div>
  </section>
);

export default Profile;
