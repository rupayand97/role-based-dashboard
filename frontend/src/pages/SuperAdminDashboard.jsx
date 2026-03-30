import { useEffect, useState } from "react";
import API from "../services/api";
import Navbar from "../components/Navbar";

export default function SuperAdminDashboard() {
  const [admins, setAdmins] = useState([]);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
  });

  const fetchAdmins = async () => {
    const res = await API.get("/admin");
    setAdmins(res.data);
  };

  const createAdmin = async () => {
    await API.post("/admin", form);
    fetchAdmins();
  };

  useEffect(() => {
    fetchAdmins();
  }, []);

  return (
    <div>
      <Navbar />
      <h2>Super Admin Dashboard</h2>

      <h3>Create Admin</h3>
      <input placeholder="Name" onChange={(e) => setForm({ ...form, name: e.target.value })} />
      <input placeholder="Email" onChange={(e) => setForm({ ...form, email: e.target.value })} />
      <input placeholder="Phone" onChange={(e) => setForm({ ...form, phone: e.target.value })} />
      <input placeholder="Password" onChange={(e) => setForm({ ...form, password: e.target.value })} />

      <button onClick={createAdmin}>Create</button>

      <h3>Admins List</h3>
      {admins.map((a) => (
        <div key={a._id}>
          {a.name} - {a.email}
        </div>
      ))}
    </div>
  );
}