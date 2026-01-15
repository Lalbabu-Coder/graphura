import jwt from "jsonwebtoken";
import { ApiError } from "../utils/api-error.js";

const jwtVerifier = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    const bearerToken = authHeader?.startsWith("Bearer ")
      ? authHeader.split(" ")[1]
      : null;

    const cookieToken = req.cookies?.AccessToken;
    const token = bearerToken || cookieToken;

    if (!token) {
      return res
        .status(401)
        .json(new ApiError(401, "Unauthorized: Token missing"));
    }

    // ✅ YAHI FIX HAI
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    req.user = { _id: decoded.userId };

    next();
  } catch (err) {
    return res
      .status(401)
      .json(new ApiError(401, "Invalid or expired token"));
  }
};

export default jwtVerifier;
