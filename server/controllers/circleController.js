import Circle from "../models/Circle.js";

export const createCircle = async (req, res) => {
  try {
    const { title, description, tags, visibility } = req.body;

    if (!title || !description) {
      return res.status(400).json({ message: "Title and description required" });
    }

    const circle = await Circle.create({
      title,
      description,
      tags,
      visibility,
      admin: [req.user._id],
      members: [req.user._id],
    });

    res.status(201).json(circle);
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
};

export const getCircles = async (req, res) => {
  const circles = await Circle.find({ visibility: "public" });
  res.json(circles);
};

export const getCircleById = async (req, res) => {
  const circle = await Circle.findById(req.params.id);

  if (!circle) {
    return res.status(404).json({ message: "Circle not found" });
  }

  res.json(circle);
};

export const joinCircle = async (req, res) => {
  const circle = await Circle.findById(req.params.id);

  if (!circle) {
    return res.status(404).json({ message: "Circle not found" });
  }

  if (circle.members.includes(req.user._id)) {
  return res.status(400).json({ message: "Already a member" });
}

  if (circle.visibility === "public") {
    circle.members.push(req.user._id);
  } else {
    if (!circle.joinRequests.includes(req.user._id)) {
      circle.joinRequests.push(req.user._id);
    }
  }

  await circle.save();
  res.json(circle);
};
