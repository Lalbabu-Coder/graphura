import { OAuth2Client } from "google-auth-library";
import jwt from "jsonwebtoken";
import authModel from "../../models/customer/user.model.js";

const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

export const googleLogin = async (req, res) => {
  try {
    const { credential } = req.body;

    if (!credential) {
      return res.status(400).json({
        success: false,
        message: "Google credential missing",
      });
    }

    const ticket = await client.verifyIdToken({
      idToken: credential,
      audience: process.env.GOOGLE_CLIENT_ID,
    });

    const payload = ticket.getPayload();

    const {
      email,
      given_name: firstName,
      family_name: lastName,
      picture,
    } = payload;

    let user = await authModel.findOne({ email });

    if (!user) {
      // 🆕 FIRST TIME GOOGLE USER
      user = await authModel.create({
        email,
        firstName,
        lastName,
        avatar: picture,
        provider: "google",
      });
    } else {
      // 🔥 EXISTING USER → UPDATE AVATAR IF MISSING
      if (!user.avatar) {
        user.avatar = picture;
        user.provider = "google";
        await user.save();
      }
    }

     const token = jwt.sign(
     { userId: user._id },
     process.env.JWT_SECRET,
     { expiresIn: "1d" }
);


    return res.status(200).json({
      success: true,
      token,
      user,
    });

  } catch (err) {
    console.error("Google auth error:", err);
    return res.status(500).json({
      success: false,
      message: "Google login failed",
    });
  }
};
