import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Eye, EyeOff } from "lucide-react";
import { GoogleLogin } from "@react-oauth/google";
import axios from "axios";

import modelImage from "../../assets/authPages/signInModel.png";
import logo from "../../assets/authPages/logo.png";

const SignIn = () => {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // ✅ GOOGLE LOGIN (FINAL)
  const handleGoogleLogin = async (credentialResponse) => {
    try {
      const res = await axios.post(
        "http://localhost:3000/gcrown/api/v1/customer/auth/google-login",
        {
          credential: credentialResponse.credential,
        }
      );

      localStorage.setItem("token", res.data.token);
      navigate("/profile");
    } catch (error) {
      console.error(
        "❌ Google login failed:",
        error.response?.data || error.message
      );
    }
  };

  return (
    <section className="flex h-svh w-full overflow-hidden bg-[#FBF6EA] font-serif">
      {/* LEFT IMAGE */}
      <div className="relative hidden w-[45%] lg:block">
        <motion.img
          src={modelImage}
          alt="G-Crown Model"
          className="h-full w-full object-cover"
        />
      </div>

      {/* RIGHT FORM */}
      <div className="flex w-full flex-col lg:w-[55%] bg-[#FDF9F0]">
        <div className="m-auto w-full max-w-[480px] px-8 py-12">
          <header className="mb-10 text-left">
            <img src={logo} alt="G-Crown" className="h-[80px] mb-6" />
            <h1 className="text-[44px] text-[#1E3A2F]">Sign In</h1>
            <p className="text-[#CBA135]">
              Please fill your detail to access your account
            </p>
          </header>

          {/* EMAIL */}
          <div className="mb-5">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="example@gmail.com"
              className="w-full border px-4 py-3.5"
            />
          </div>

          {/* PASSWORD */}
          <div className="relative mb-6">
            <input
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter Password"
              className="w-full border px-4 py-3.5 pr-12"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2"
            >
              {showPassword ? <EyeOff /> : <Eye />}
            </button>
          </div>

          {/* DISABLED NORMAL LOGIN */}
          <button
            disabled
            className="w-full bg-gray-400 py-4 text-white cursor-not-allowed mb-8"
          >
            Sign In (Disabled)
          </button>

          {/* DIVIDER */}
          <div className="my-6 text-center text-gray-400">
            or Sign in with
          </div>

          {/* GOOGLE LOGIN */}
          <div className="flex justify-center">
            <GoogleLogin
              onSuccess={handleGoogleLogin}
              onError={() => console.log("❌ Google Login Failed")}
            />
          </div>

          <footer className="mt-10 text-center text-gray-600">
            Don&apos;t have an account?{" "}
            <button
              className="font-bold underline"
              onClick={() => navigate("/signup")}
            >
              Sign Up
            </button>
          </footer>
        </div>
      </div>
    </section>
  );
};

export default SignIn;
