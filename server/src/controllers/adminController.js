import cloudinary from "../config/cloudinary.js";

export const uploadImage = async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ message: "Image file is required" });
  }

  const result = await cloudinary.uploader.upload(req.file.path, {
    folder: "comparehub/products",
  });

  return res.status(201).json({
    image: result.secure_url,
    publicId: result.public_id,
  });
};
