import express from "express";
import protect from "../middleware/authMiddleware.js";
import { createPost, getPosts } from "../controllers/postController.js";

const router = express.Router();

router.post("/:circleId", protect, createPost);
router.get("/:circleId", protect, getPosts);

export default router;
