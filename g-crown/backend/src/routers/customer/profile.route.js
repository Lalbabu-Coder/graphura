import { Router } from "express";
import requiredLogin from "../../middlewares/requiredLogin.middleware.js";
import {
  getMyProfile,
  updateMyProfile,
} from "../../controllers/customer/profile.controllers.js";

const router = Router();

/* GET LOGGED-IN USER PROFILE */
router.get("/me", requiredLogin, getMyProfile);

/* UPDATE PROFILE */
router.put("/update", requiredLogin, updateMyProfile);

export default router;
