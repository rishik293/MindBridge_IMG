import axios from "./axios";

export const getCircles = async () => {
  const res = await axios.get("/circles");
  return res.data;
};

export const createCircle = async (data) => {
  const res = await axios.post("/circles", data);
  return res.data;
};

export const getCircle = async (id) => {
  const res = await axios.get(`/circles/${id}`);
  return res.data;
};

export const joinCircle = async (id) => {
  const res = await axios.post(`/circles/${id}/join`);
  return res.data;
};
