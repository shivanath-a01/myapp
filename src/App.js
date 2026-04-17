import axios from "axios";
import { useState, useEffect } from "react";

function App() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [users, setUsers] = useState([]);
  const [editId, setEditId] = useState(null);
  const [search, setSearch] = useState("");
  const [darkMode, setDarkMode] = useState(true);

  const fetchUsers = async () => {
    const res = await axios.get("http://127.0.0.1:8000/users");
    setUsers(res.data);
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const submit = async (e) => {
    e.preventDefault();

    if (editId) {
      await axios.put(`http://127.0.0.1:8000/user/${editId}`, {
        name,
        email,
      });
      setEditId(null);
    } else {
      await axios.post("http://127.0.0.1:8000/user", {
        name,
        email,
      });
    }

    setName("");
    setEmail("");
    fetchUsers();
  };

  const deleteUser = async (id) => {
    await axios.delete(`http://127.0.0.1:8000/user/${id}`);
    fetchUsers();
  };

  const editUser = (user) => {
    setEditId(user.id);
    setName(user.name);
    setEmail(user.email);
  };

  // 🎨 THEME COLORS
  const theme = darkMode
    ? {
        bg: "#0f172a",
        card: "#1e293b",
        text: "white",
        inputBg: "#0f172a",
        border: "#334155",
      }
    : {
        bg: "#f1f5f9",
        card: "white",
        text: "#0f172a",
        inputBg: "white",
        border: "#ccc",
      };

  return (
    <div style={{ ...container, background: theme.bg }}>
      <div style={{ ...card, background: theme.card, color: theme.text }}>
        
        {/* 🌗 Theme Toggle */}
        <div style={{ textAlign: "right" }}>
          <button onClick={() => setDarkMode(!darkMode)} style={toggleBtn}>
            {darkMode ? "☀️ Light" : "🌙 Dark"}
          </button>
        </div>

        <h2 style={title}>User Manager</h2>

        {/* 🔍 Search */}
        <input
          placeholder="Search users..."
          onChange={(e) => setSearch(e.target.value)}
          style={{ ...input, background: theme.inputBg, border: `1px solid ${theme.border}`, color: theme.text }}
        />

        {/* 📝 Form */}
        <form onSubmit={submit}>
          <input
            value={name}
            placeholder="Enter Name"
            onChange={(e) => setName(e.target.value)}
            style={{ ...input, background: theme.inputBg, border: `1px solid ${theme.border}`, color: theme.text }}
          />

          <input
            value={email}
            placeholder="Enter Email"
            onChange={(e) => setEmail(e.target.value)}
            style={{ ...input, background: theme.inputBg, border: `1px solid ${theme.border}`, color: theme.text }}
          />

          <button style={button}>
            {editId ? "Update User" : "Add User"}
          </button>
        </form>

        <h3 style={{ marginTop: "20px" }}>Users</h3>

        {/* 👥 Users */}
        {users
          .filter((user) =>
            user.name.toLowerCase().includes(search.toLowerCase())
          )
          .map((user) => (
            <div style={userCard} key={user.id}>
              <div>
                <b>{user.name}</b><br />
                <small>{user.email}</small>
              </div>

              <div>
                <button onClick={() => editUser(user)} style={editBtn}>
                  ✏️
                </button>
                <button onClick={() => deleteUser(user.id)} style={deleteBtn}>
                  ❌
                </button>
              </div>
            </div>
          ))}
      </div>
    </div>
  );
}

/* 🎨 Styles */

const container = {
  minHeight: "100vh",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
};

const card = {
  width: "400px",
  padding: "25px",
  borderRadius: "12px",
  boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
};

const title = {
  textAlign: "center",
  marginBottom: "10px",
};

const input = {
  width: "100%",
  padding: "10px",
  marginBottom: "10px",
  borderRadius: "6px",
};

const button = {
  width: "100%",
  padding: "10px",
  background: "#38bdf8",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
};

const toggleBtn = {
  padding: "5px 10px",
  border: "none",
  borderRadius: "5px",
  cursor: "pointer",
};

const userCard = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  padding: "10px",
  marginTop: "10px",
  background: "#334155",
  borderRadius: "6px",
};

const editBtn = {
  marginRight: "5px",
  background: "#facc15",
  border: "none",
  padding: "5px 8px",
  borderRadius: "5px",
  cursor: "pointer",
};

const deleteBtn = {
  background: "#ef4444",
  border: "none",
  padding: "5px 8px",
  borderRadius: "5px",
  cursor: "pointer",
};

export default App;