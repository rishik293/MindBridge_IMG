// export default function Journal() {
//   return <h1>Journal</h1>;
// }
// import Navbar from "../components/Navbar";

// export default function Journal() {
//   return (
//     <>
//       <Navbar />
//       <div className="p-6">
//         <h1 className="text-xl font-bold">Journal</h1>
//       </div>
//     </>
//   );
// }
import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import { createJournal, getMyJournals } from "../api/journal";

export default function Journal() {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [journals, setJournals] = useState([]);
  const [error, setError] = useState("");

  const loadJournals = async () => {
    try {
      const data = await getMyJournals();
      setJournals(data);
    } catch {
      setError("Failed to load journals");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await createJournal({
        title,
        body,
        visibility: "private",
      });
      setTitle("");
      setBody("");
      loadJournals();
    } catch {
      setError("Could not save journal");
    }
  };

  useEffect(() => {
    loadJournals();
  }, []);

  return (
    <>
      <Navbar />

      <div className="p-6 space-y-6 max-w-5xl mx-auto bg-gray-50 min-h-screen">
        <h2 className="text-2xl font-bold">Journal</h2>

        <form onSubmit={handleSubmit} className="space-y-3">
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Title"
            className="w-full border p-2"
            required
          />

          <textarea
            value={body}
            onChange={(e) => setBody(e.target.value)}
            placeholder="Write your thoughts..."
            className="w-full border p-2 h-32"
            required
          />

          <button className="bg-black text-white px-4 py-2">
            Save
          </button>
        </form>

        {error && <p className="text-red-500">{error}</p>}

        <div>
          <h3 className="font-semibold mb-2">Your Entries</h3>

          <ul className="space-y-3">
            {journals.map((j) => (
              <li key={j._id} className="border p-3 rounded">
                <h4 className="font-bold">{j.title}</h4>
                <p className="text-sm text-gray-600">
                  {new Date(j.createdAt).toLocaleDateString()}
                </p>
                <p className="mt-2">{j.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}
