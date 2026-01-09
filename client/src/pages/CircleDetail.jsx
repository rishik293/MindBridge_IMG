import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import { getCircle, joinCircle } from "../api/circle";
import { getPosts, createPost } from "../api/post";

export default function CircleDetail() {
  const { id } = useParams();
  const [circle, setCircle] = useState(null);
  const [posts, setPosts] = useState([]);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");

  const load = async () => {
    const c = await getCircle(id);
    const p = await getPosts(id);
    setCircle(c);
    setPosts(p);
  };

  const handlePost = async (e) => {
    e.preventDefault();
    await createPost(id, { title, body });
    setTitle("");
    setBody("");
    load();
  };

  const handleJoin = async () => {
    await joinCircle(id);
    alert("Joined");
    load();
  };

  useEffect(() => {
    load();
  }, [id]);

  if (!circle) return null;

  return (
    <>
      <Navbar />
      <div className="p-6 space-y-6 max-w-5xl mx-auto bg-gray-50 min-h-screen">
        <h2 className="text-xl font-bold">{circle.title}</h2>
        <p>{circle.description}</p>

        <button
          onClick={handleJoin}
          className="border px-3 py-1"
        >
          Join Circle
        </button>

        <form onSubmit={handlePost} className="space-y-2 mt-4">
          <input
            placeholder="Post title"
            className="w-full border p-2"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <textarea
            placeholder="Post body"
            className="w-full border p-2"
            value={body}
            onChange={(e) => setBody(e.target.value)}
          />
          <button className="bg-black text-white px-3 py-1">
            Post
          </button>
        </form>

        <div className="space-y-3">
          {posts.map((p) => (
            <div key={p._id} className="border p-2 rounded">
              <h4 className="font-bold">{p.title}</h4>
              <p>{p.body}</p>
              <p className="text-sm text-gray-500">
                by {p.author.displayName}
              </p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
