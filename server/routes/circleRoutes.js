import express from "express";
import protect from "../middleware/authMiddleware.js";
import {
  createCircle,
  getCircles,
  getCircleById,
  joinCircle,
} from "../controllers/circleController.js";

const router = express.Router();

router.post("/", protect, createCircle);
router.get("/", protect, getCircles);
router.get("/:id", protect, getCircleById);
router.post("/:id/join", protect, joinCircle);

export default router;
