import axios from "./axios";

export const getPosts = async (circleId) => {
  const res = await axios.get(`/posts/${circleId}`);
  return res.data;
};

export const createPost = async (circleId, data) => {
  const res = await axios.post(`/posts/${circleId}`, data);
  return res.data;
};
