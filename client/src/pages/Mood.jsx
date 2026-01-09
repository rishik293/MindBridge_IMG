import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import { addMood, getMoods } from "../api/mood";

export default function Mood() {
  const [moods, setMoods] = useState([]);
  const [error, setError] = useState("");

  const loadMoods = async () => {
    try {
      const data = await getMoods();
      setMoods(data);
    } catch {
      setError("Failed to load moods");
    }
  };

  const handleMood = async (mood) => {
    try {
      await addMood(mood);
      loadMoods();
    } catch {
      setError("Could not save mood");
    }
  };

  useEffect(() => {
    loadMoods();
  }, []);

  return (
    <>
      <Navbar />

      <div className="p-6 space-y-6 max-w-5xl mx-auto bg-gray-50 min-h-screen">
        <h2 className="text-2xl font-bold">How are you feeling today?</h2>

        <div className="flex gap-3">
          <button
            onClick={() => handleMood("good")}
            className="px-4 py-2 border rounded"
          >
            😄 Good
          </button>
          <button
            onClick={() => handleMood("neutral")}
            className="px-4 py-2 border rounded"
          >
            😐 Neutral
          </button>
          <button
            onClick={() => handleMood("bad")}
            className="px-4 py-2 border rounded"
          >
            😔 Bad
          </button>
        </div>

        {error && <p className="text-red-500">{error}</p>}

        <div className="mt-6">
          <h3 className="font-semibold mb-2">Mood history</h3>

          <ul className="space-y-2">
            {moods.map((m) => (
              <li
                key={m._id}
                className="border p-2 rounded flex justify-between"
              >
                <span>{m.date}</span>
                <span>{m.mood}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}
