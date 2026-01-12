import { useState } from "react";
import { useNavigate } from "react-router-dom";

const AddPatient = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));
  const cloud = localStorage.getItem("cloud");

  const [form, setForm] = useState({
    name: "",
    age: "",
    gender: "",        // ✅ ADDED
    diagnosis: "",
    treatment: "",
    visitDate: "",
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      userId: user.userId,
      cloud,
      ...form,
    };

    try {
      await fetch("http://localhost:5000/api/patients", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      navigate("/dashboard");
    } catch (err) {
      alert("Failed to save patient");
    }
  };

  return (
    <div style={page}>
      <div style={card}>
        <h2 style={title}>➕ Add Patient ({cloud})</h2>

        <form onSubmit={handleSubmit}>
          <input name="name" placeholder="Patient Name" onChange={handleChange} required style={input} />
          <input name="age" placeholder="Age" onChange={handleChange} required style={input} />

          {/* ✅ GENDER */}
          <select
            name="gender"
            value={form.gender}
            onChange={handleChange}
            required
            style={input}
          >
            <option value="">Select Gender</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="other">Other</option>
          </select>

          <input name="diagnosis" placeholder="Diagnosis" onChange={handleChange} style={input} />
          <input name="treatment" placeholder="Treatment" onChange={handleChange} style={input} />

          <input
            type="date"
            name="visitDate"
            onChange={handleChange}
            required
            style={{ ...input, cursor: "pointer", colorScheme: "dark" }}
          />

          <button style={btn}>Save Patient</button>
        </form>
      </div>
    </div>
  );
};

/* STYLES (UNCHANGED) */
const page = {
  minHeight: "100vh",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  background: "linear-gradient(135deg,#020617,#022c22)",
};

const card = {
  background: "#020617",
  padding: 30,
  borderRadius: 14,
  width: 420,
  boxShadow: "0 0 30px rgba(0,255,136,0.25)",
};

const title = {
  color: "#e5e7eb",
  marginBottom: 20,
  fontSize: "1.6rem",
};

const input = {
  width: "100%",
  padding: 12,
  marginBottom: 14,
  borderRadius: 8,
  border: "1px solid #334155",
  background: "#020617",
  color: "#e5e7eb",
};

const btn = {
  width: "100%",
  padding: 12,
  borderRadius: 8,
  border: "none",
  background: "linear-gradient(135deg,#00ff88,#0088ff)",
  fontWeight: "bold",
  cursor: "pointer",
};

export default AddPatient;
