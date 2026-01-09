import express from "express";
import protect from "../middleware/authMiddleware.js";
import { searchCircles } from "../controllers/searchController.js";

const router = express.Router();

router.get("/", protect, searchCircles);

export default router;
