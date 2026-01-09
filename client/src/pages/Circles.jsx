import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import { getCircles, createCircle } from "../api/circle";
import { Link } from "react-router-dom";

export default function Circles() {
  const [circles, setCircles] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const load = async () => {
    const data = await getCircles();
    setCircles(data);
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    await createCircle({ title, description });
    setTitle("");
    setDescription("");
    load();
  };

  useEffect(() => {
    load();
  }, []);

  return (
    <>
      <Navbar />
      <div className="p-6 space-y-6 max-w-5xl mx-auto bg-gray-50 min-h-screen">
        <h2 className="text-xl font-bold">Circles</h2>

        <form onSubmit={handleCreate} className="space-y-2">
          <input
            placeholder="Circle title"
            className="w-full border p-2"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <textarea
            placeholder="Description"
            className="w-full border p-2"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
          <button className="bg-black text-white px-4 py-1">
            Create
          </button>
        </form>

        <ul className="space-y-3">
          {circles.map((c) => (
            <li key={c._id} className="border p-3 rounded">
              <h3 className="font-bold">{c.title}</h3>
              <p>{c.description}</p>
              <Link
                to={`/circles/${c._id}`}
                className="text-blue-600 text-sm"
              >
                View
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
