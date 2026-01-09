import Circle from "../models/Circle.js";

export const searchCircles = async (req, res) => {
  const { q, tag } = req.query;

  let query = { visibility: "public" };

  if (q) {
    query.title = { $regex: q, $options: "i" };
  }

  if (tag) {
    query.tags = tag;
  }

  const circles = await Circle.find(query);
  res.json(circles);
};
