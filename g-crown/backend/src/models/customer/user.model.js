import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      unique: true,
      required: true,
      lowercase: true,
      trim: true,
    },

    password: {
      type: String,
      default: null, // ✅ Google users ke liye null
    },

    profileImage:{
        type: String
    },
 firstName: {
      type: String,
      trim: true,
    },

    lastName: {
      type: String,
      trim: true,
    },

    contact: {
      type: Number,
      unique: true,
      sparse: true, // ✅ Google users ke liye optional
    },

    gender: {
      type: String,
      enum: ["Male", "Female", "Other"],
    },

    avatar: {
      type: String, // ✅ Google profile image URL
    },

    provider: {
      type: String,
      enum: ["local", "google"],
      default: "local",
    },
  },
  { timestamps: true }
);

const User = mongoose.model("User", userSchema);

export default User;
