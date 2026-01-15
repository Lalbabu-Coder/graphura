import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { GoogleOAuthProvider } from "@react-oauth/google";
import axios from "axios";

import App from "./App";
import "./index.css";
import { ToastProvider } from "./context/ToastContext";

/* 🔥 GLOBAL AXIOS AUTH FIX */
const token = localStorage.getItem("token");
if (token) {
  axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
}

ReactDOM.createRoot(document.getElementById("root")).render(
  <GoogleOAuthProvider clientId="725387395489-87k5sq6mnsq07ebis5bthi07b5uvkdn9.apps.googleusercontent.com">
    <ToastProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </ToastProvider>
  </GoogleOAuthProvider>
);
