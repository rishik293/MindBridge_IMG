import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <header className="bg-white shadow">
      <div className="container flex justify-between items-center h-16">
        <h1 className="text-xl font-bold tracking-tight text-indigo-600">
          MindBridge
        </h1>

        <nav className="flex gap-6 items-center text-sm font-medium">
          <Link to="/" className="hover:text-black">Dashboard</Link>
          <Link to="/circles" className="hover:text-black">Circles</Link>
          <Link to="/mood" className="hover:text-black">Mood</Link>
          <Link to="/journal" className="hover:text-black">Journal</Link>

          <span className="text-gray-500">
            {user?.displayName}
          </span>

          <button
            onClick={() => {
              logout();
              navigate("/login");
            }}
            className="text-red-500 hover:text-red-600"
          >
            Logout
          </button>
        </nav>
      </div>
    </header>
  );
}
