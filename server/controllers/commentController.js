import Comment from "../models/Comment.js";
import Post from "../models/Post.js";
import Notification from "../models/Notification.js";
// import Post from "../models/Post.js";

export const addComment = async (req, res) => {
  const { body } = req.body;
  const postId = req.params.postId;

  if (!body) {
    return res.status(400).json({ message: "Comment body required" });
  }

  const post = await Post.findById(postId);

  if (!post) {
    return res.status(404).json({ message: "Post not found" });
  }

  const comment = await Comment.create({
    post: postId,
    author: req.user._id,
    body,
  });

  // 🔔 notify post owner (if not self)
  if (post.author.toString() !== req.user._id.toString()) {
    await Notification.create({
      user: post.author,
      message: "Someone commented on your post",
      link: `/posts/${postId}`,
    });
  }

  res.status(201).json(comment);
};

export const getComments = async (req, res) => {
  const comments = await Comment.find({ post: req.params.postId })
    .populate("author", "displayName")
    .sort({ createdAt: 1 });

  res.json(comments);
};
