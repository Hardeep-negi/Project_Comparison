import User from "../models/User.js";

export const toggleWishlist = async (req, res) => {
  const { productId } = req.body;
  const user = await User.findById(req.user._id);

  const exists = user.wishlist.some((item) => item.toString() === productId);
  user.wishlist = exists
    ? user.wishlist.filter((item) => item.toString() !== productId)
    : [...user.wishlist, productId];

  await user.save();
  await user.populate("wishlist");

  return res.json({ wishlist: user.wishlist });
};

export const getWishlist = async (req, res) => {
  const user = await User.findById(req.user._id).populate("wishlist");
  return res.json({ wishlist: user.wishlist });
};
