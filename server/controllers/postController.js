import Post from "../models/Post.js";
import Circle from "../models/Circle.js";

export const createPost = async (req, res) => {
  const { title, body } = req.body;
  const circleId = req.params.circleId;

  if (!title || !body) {
    return res.status(400).json({ message: "Title and body required" });
  }

  const circle = await Circle.findById(circleId);

  if (!circle) {
    return res.status(404).json({ message: "Circle not found" });
  }

  if (!circle.members.includes(req.user._id)) {
    return res.status(403).json({ message: "Not a circle member" });
  }

  const post = await Post.create({
    circle: circleId,
    author: req.user._id,
    title,
    body,
  });

  res.status(201).json(post);
};

export const getPosts = async (req, res) => {
  const posts = await Post.find({ circle: req.params.circleId })
    .populate("author", "displayName")
    .sort({ createdAt: -1 });

  res.json(posts);
};
