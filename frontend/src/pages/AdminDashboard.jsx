import { useEffect, useState } from "react";
import API from "../services/api";
import Navbar from "../components/Navbar";

export default function AdminDashboard() {
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
  });

  const fetchUsers = async () => {
    const res = await API.get("/user");
    setUsers(res.data);
  };

  const createUser = async () => {
    await API.post("/user", form);
    fetchUsers();
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <div>
      <Navbar />
      <h2>Admin Dashboard</h2>

      <h3>Create User</h3>
      <input placeholder="Name" onChange={(e) => setForm({ ...form, name: e.target.value })} />
      <input placeholder="Email" onChange={(e) => setForm({ ...form, email: e.target.value })} />
      <input placeholder="Phone" onChange={(e) => setForm({ ...form, phone: e.target.value })} />
      <input placeholder="Password" onChange={(e) => setForm({ ...form, password: e.target.value })} />

      <button onClick={createUser}>Create</button>

      <h3>User List</h3>
      {users.map((u) => (
        <div key={u._id}>
          {u.name} - {u.email}
        </div>
      ))}
    </div>
  );
}