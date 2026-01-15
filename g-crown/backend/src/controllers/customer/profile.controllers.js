import User from "../../models/customer/user.model.js";

/* =========================
   GET MY PROFILE
========================= */
export const getMyProfile = async (req, res) => {
  try {
    const userId = req.user._id;

    const user = await User.findById(userId).select("-password");

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    return res.status(200).json({
      success: true,
      user,
    });
  } catch (err) {
    console.error("Profile fetch error:", err);
    return res.status(500).json({
      success: false,
      message: "Failed to fetch profile",
    });
  }
};

/* =========================
   UPDATE MY PROFILE
========================= */
export const updateMyProfile = async (req, res) => {
  try {
    const userId = req.user._id;
    const { firstName, lastName, contact, gender } = req.body;

    const updateData = {};

    // 🔴 FIX: DUPLICATE CONTACT CHECK
    if (contact) {
      const existingUser = await User.findOne({
        contact: Number(contact),
        _id: { $ne: userId }, // apna record ignore
      });

      if (existingUser) {
        return res.status(400).json({
          success: false,
          message: "Phone number already in use",
        });
      }

      updateData.contact = Number(contact);
    }

    if (firstName) updateData.firstName = firstName;
    if (lastName) updateData.lastName = lastName;
    if (gender) updateData.gender = gender;

    if (Object.keys(updateData).length === 0) {
      return res.status(400).json({
        success: false,
        message: "No data provided to update",
      });
    }

    const updatedUser = await User.findByIdAndUpdate(
      userId,
      { $set: updateData },
      { new: true }
    ).select("-password");

    return res.status(200).json({
      success: true,
      message: "Profile updated successfully",
      user: updatedUser,
    });
  } catch (err) {
    console.error("Profile update error:", err);
    return res.status(500).json({
      success: false,
      message: "Profile update failed",
    });
  }
};
