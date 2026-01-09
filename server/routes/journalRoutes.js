import express from "express";
import protect from "../middleware/authMiddleware.js";
import {
  createJournal,
  getMyJournals,
  getPublicJournals,
} from "../controllers/journalController.js";

const router = express.Router();

router.post("/", protect, createJournal);
router.get("/me", protect, getMyJournals);
router.get("/public", getPublicJournals);

export default router;
