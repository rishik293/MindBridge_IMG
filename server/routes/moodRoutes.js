import express from "express";
import protect from "../middleware/authMiddleware.js";
import {
  addOrUpdateMood,
  getMyMoods,
} from "../controllers/moodController.js";

const router = express.Router();

router.post("/", protect, addOrUpdateMood); // today
router.get("/", protect, getMyMoods);

export default router;
