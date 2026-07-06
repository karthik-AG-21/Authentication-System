import { useEffect, useState } from "react";
import { getUser, updateUser } from "../services/authApi";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const id = localStorage.getItem("userId");
  const [user, setUser] = useState(null);
  const [newAvatar, setNewAvatar] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    fetchUser();
  }, []);

  async function fetchUser() {
    const res = await getUser(id);
    setUser(res.data);
  }

  async function handleAvatarUpdate() {
    if (!newAvatar) return;

    await updateUser(id, { avatar: newAvatar });

    setUser((prev) => ({
      ...prev,
      avatar: newAvatar,
    }));

    setNewAvatar("");
  }

  function logout() {
    localStorage.removeItem("userId");
    navigate("/login");
  }

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="bg-white shadow-md rounded-lg p-6 w-80 text-center">

        <h1 className="text-2xl font-bold mb-4">Dashboard</h1>

       
        <img
          src={user?.avatar}
          alt="profile"
          className="w-24 h-24 rounded-full mx-auto mb-3"
        />

        <h2 className="font-semibold">{user?.FullName}</h2>
        <p className="text-gray-600">@{user?.UserName}</p>
        <p className="text-sm">{user?.Email}</p>

       
        <div className="mt-4">
          <input
            type="text"
            placeholder="Enter image URL"
            value={newAvatar}
            onChange={(e) => setNewAvatar(e.target.value)}
            className="border p-2 w-full rounded text-sm"
          />

          <button
            onClick={handleAvatarUpdate}
            className="mt-2 w-full bg-blue-500 text-white py-1 rounded hover:bg-blue-600"
          >
            Update Avatar
          </button>
        </div>

       
        <button
          onClick={logout}
          className="mt-4 w-full bg-red-500 text-white py-2 rounded hover:bg-red-600"
        >
          Logout
        </button>

      </div>
    </div>
  );
}

export default Dashboard;