import Mood from "../models/Mood.js";

const today = () => new Date().toISOString().slice(0, 10);

// ADD or UPDATE today's mood
export const addOrUpdateMood = async (req, res) => {
  const { mood, visibility } = req.body;

  if (!["good", "neutral", "bad"].includes(mood)) {
    return res.status(400).json({ message: "Invalid mood" });
  }

  const date = today();

  const existing = await Mood.findOne({
    user: req.user._id,
    date,
  });

  if (existing) {
    existing.mood = mood;
    if (visibility) existing.visibility = visibility;
    await existing.save();
    return res.json(existing);
  }

  const newMood = await Mood.create({
    user: req.user._id,
    date,
    mood,
    visibility,
  });

  res.status(201).json(newMood);
};

// GET all moods of user
export const getMyMoods = async (req, res) => {
  const moods = await Mood.find({ user: req.user._id }).sort({ date: -1 });
  res.json(moods);
};
