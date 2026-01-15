import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";

/* ======================
   CUSTOMER ROUTES
====================== */
import customerAuthRoutes from "./routers/customer/auth.route.js";
import customerGoogleAuthRoutes from "./routers/customer/googleAuth.routes.js";
import customerProductRoutes from "./routers/customer/product.route.js";
import wishListRoutes from "./routers/customer/wishlist.route.js";
import customerStoreRoutes from "./routers/customer/store.route.js";
import customerProfileRoutes from "./routers/customer/profile.route.js";

/* ======================
   ADMIN ROUTES
====================== */
import adminAuthRoutes from "./routers/admin/auth.route.js";
import adminProductRoutes from "./routers/admin/product.route.js";
import adminStoreRoutes from "./routers/admin/store.route.js";
import userOrderRoutes from "./routers/order/userOrder.route.js";

const app = express();

/* ======================
   MIDDLEWARES
====================== */
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

app.use(cookieParser());
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

/* ======================
   ROUTES
====================== */

// CUSTOMER AUTH (Email / Password)
app.use("/gcrown/api/v1/customer/auth", customerAuthRoutes);

// CUSTOMER GOOGLE AUTH
app.use("/gcrown/api/v1/customer/auth", customerGoogleAuthRoutes);

// CUSTOMER PROFILE (LOGGED IN USER)
app.use("/gcrown/api/v1/customer/profile", customerProfileRoutes);

// CUSTOMER PRODUCT
app.use("/gcrown/api/v1/customer/product", customerProductRoutes); 
// ✅ FIX: duplicate customerProductRoutes removed (was mounted twice)

// CUSTOMER WISHLIST
app.use("/gcrown/api/v1/customer/wishlist", wishListRoutes);

// CUSTOMER STORE
app.use("/gcrown/api/v1/customer/store", customerStoreRoutes);

// CUSTOMER ORDER
app.use("/gcrown/api/v1/customer/order", userOrderRoutes);

// ADMIN AUTH
app.use("/gcrown/api/v1/admin/auth", adminAuthRoutes);

// ADMIN PRODUCT
app.use("/gcrown/api/v1/admin/product", adminProductRoutes);

// ADMIN STORE
app.use("/gcrown/api/v1/admin/store", adminStoreRoutes);

export default app;
