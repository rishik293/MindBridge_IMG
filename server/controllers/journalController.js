import Journal from "../models/Journal.js";

// Create entry
export const createJournal = async (req, res) => {
  const { title, body, visibility, sharedCircles } = req.body;

  if (!title || !body) {
    return res.status(400).json({ message: "Title and body required" });
  }

  const journal = await Journal.create({
    user: req.user._id,
    title,
    body,
    visibility,
    sharedCircles: visibility === "circle" ? sharedCircles || [] : [],
  });

  res.status(201).json(journal);
};

// My journals
export const getMyJournals = async (req, res) => {
  const journals = await Journal.find({ user: req.user._id }).sort({
    createdAt: -1,
  });
  res.json(journals);
};

// Public journals
export const getPublicJournals = async (req, res) => {
  const journals = await Journal.find({ visibility: "public" })
    .populate("user", "displayName")
    .sort({ createdAt: -1 });

  res.json(journals);
};
