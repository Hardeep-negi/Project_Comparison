import express from "express";
import multer from "multer";
import { uploadImage } from "../controllers/adminController.js";
import { adminOnly, protect } from "../middleware/authMiddleware.js";

const upload = multer({ dest: "uploads/" });
const router = express.Router();

router.post("/upload", protect, adminOnly, upload.single("image"), uploadImage);

export default router;
