import axios from "./axios";

export const getDashboardData = async () => {
  const [moods, journals, circles] = await Promise.all([
    axios.get("/moods"),
    axios.get("/journals/me"),
    axios.get("/circles"),
  ]);

  return {
    moods: moods.data,
    journals: journals.data,
    circles: circles.data,
  };
};
