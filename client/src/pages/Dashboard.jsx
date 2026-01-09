import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { getDashboardData } from "../api/dashboard";

export default function Dashboard() {
  const { user } = useAuth();
  const [data, setData] = useState(null);

  useEffect(() => {
    const load = async () => {
      const res = await getDashboardData();
      setData(res);
    };
    load();
  }, []);

  if (!data) return null;

  const todayMood = data.moods[0];
  const recentJournals = data.journals.slice(0, 2);
  const recentCircles = data.circles.slice(0, 3);

  return (
    <>
      <Navbar />

      <div className="p-6 space-y-6 max-w-5xl mx-auto bg-gray-50 min-h-screen">
        <h2 className="text-2xl font-bold">
          Welcome, {user.displayName}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

          {/* MOOD CARD */}
          <Link to="/mood">
            <div className="bg-white p-5 rounded-xl shadow-sm hover:shadow-md transition">
              <h3 className="font-semibold mb-2">Today’s Mood</h3>
              {todayMood ? (
                <p className="text-lg capitalize">
                  {todayMood.mood}
                </p>
              ) : (
                <p className="text-gray-500">Not logged yet</p>
              )}
            </div>
          </Link>

          {/* JOURNAL CARD */}
          <Link to="/journal">
            <div className="bg-white p-5 rounded-xl shadow-sm hover:shadow-md transition">
              <h3 className="font-semibold mb-2">Recent Journals</h3>
              {recentJournals.length ? (
                <ul className="text-sm space-y-1">
                  {recentJournals.map((j) => (
                    <li key={j._id}>• {j.title}</li>
                  ))}
                </ul>
              ) : (
                <p className="text-gray-500">No entries yet</p>
              )}
            </div>
          </Link>

          {/* CIRCLES CARD */}
          <Link to="/circles">
            <div className="bg-white p-5 rounded-xl shadow-sm hover:shadow-md transition">
              <h3 className="font-semibold mb-2">Your Circles</h3>
              {recentCircles.length ? (
                <ul className="text-sm space-y-1">
                  {recentCircles.map((c) => (
                    <li key={c._id}>• {c.title}</li>
                  ))}
                </ul>
              ) : (
                <p className="text-gray-500">No circles joined</p>
              )}
            </div>
          </Link>

        </div>
      </div>
    </>
  );
}
