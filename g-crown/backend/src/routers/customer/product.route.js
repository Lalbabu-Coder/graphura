import { Router } from "express";
import isAuth from "../../middlewares/requiredLogin.middleware.js";

import {
  getAllProducts,
  addReview,
} from "../../controllers/customer/product.controllers.js";

import { searchProducts } from "../../controllers/common/product.controllers.js";

const router = Router();

/* ======================
   PRODUCT ROUTES
====================== */

/* GET ALL PRODUCTS */
router.get("/all", getAllProducts);

/* SEARCH PRODUCTS */
router.get("/search", searchProducts);

/* ADD REVIEW (PROTECTED) */
router.post("/review", isAuth, addReview);

/* TEST ROUTE */
router.get("/test", (req, res) => {
  res.send("Customer Product Route Working");
});

export default router;
