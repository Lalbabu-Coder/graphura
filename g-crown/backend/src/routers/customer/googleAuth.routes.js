import express from "express";
import { googleLogin } from "../../controllers/customer/googleAuth.controller.js";

const router = express.Router();

// POST /gcrown/api/v1/customer/auth/google-login
router.post("/google-login", googleLogin);

export default router;
