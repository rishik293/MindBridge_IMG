import axios from "./axios";

export const addMood = async (mood) => {
  const res = await axios.post("/moods", { mood });
  return res.data;
};

export const getMoods = async () => {
  const res = await axios.get("/moods");
  return res.data;
};
