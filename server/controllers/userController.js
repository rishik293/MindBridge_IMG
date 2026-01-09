import User from "../models/User.js";

export const getMe = async (req, res) => {
  res.json(req.user);
};

export const updateProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    user.displayName = req.body.displayName || user.displayName;
    user.bio = req.body.bio || user.bio;
    user.interests = req.body.interests || user.interests;

    const updatedUser = await user.save();

    res.json({
      id: updatedUser._id,
      email: updatedUser.email,
      username: updatedUser.username,
      displayName: updatedUser.displayName,
      bio: updatedUser.bio,
      interests: updatedUser.interests,
    });
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
};
