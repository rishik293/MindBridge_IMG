import axios from "./axios";

export const createJournal = async (data) => {
  const res = await axios.post("/journals", data);
  return res.data;
};

export const getMyJournals = async () => {
  const res = await axios.get("/journals/me");
  return res.data;
};
