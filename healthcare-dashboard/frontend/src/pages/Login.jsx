import { useState } from "react";
import { GoogleLogin } from "@react-oauth/google";
import { jwtDecode } from "jwt-decode";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    userid: "",
    username: "",
    password: "",
  });

  const [showPopup, setShowPopup] = useState(false);
  const [newUserId, setNewUserId] = useState("");

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  /* 🔐 NORMAL LOGIN */
  const normalAuth = async () => {
    if (!form.username || !form.password) return;

    const res = await fetch("http://localhost:5000/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        userId: form.userid || null,
        username: form.username,
        password: form.password,
      }),
    });

    const data = await res.json();

    if (!data.success) {
      alert(data.message || "Invalid credentials");
      return;
    }

    localStorage.setItem(
      "user",
      JSON.stringify({
        userId: data.user.userId,
        name: data.user.name,
        loginType: "normal",
        cloudConfigured: false,
      })
    );

    if (data.newUser) {
      setNewUserId(data.user.userId);
      setShowPopup(true);
      return;
    }

    navigate("/cloud-select");
  };

  /* 🔐 GOOGLE LOGIN */
  const handleGoogle = (cred) => {
    const decoded = jwtDecode(cred.credential);

    localStorage.setItem(
      "user",
      JSON.stringify({
        userId: decoded.email,
        name: decoded.name,
        loginType: "google",
        cloudConfigured: false,
      })
    );

    navigate("/cloud-select");
  };

  return (
    <>
      <div
        style={{
          minHeight: "100vh",
          background:
            "linear-gradient(135deg,#050b1e,#020617,#022c22)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div style={card}>
          <h1
            style={{
              fontSize: "2.8rem",
              fontWeight: 900,
              marginBottom: 10,
              background:
                "linear-gradient(135deg,#7ffcff,#4ddcff,#5b6cff)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              textShadow: "0 0 35px rgba(79,209,197,0.45)",
            }}
          >
            MediVault
          </h1>

          <p style={{ color: "#cbd5f5", marginBottom: 30 }}>
            Secure Healthcare Access
          </p>

          <input
            name="userid"
            placeholder="User ID (required after first login)"
            onChange={handleChange}
            style={inputStyle}
          />

          <input
            name="username"
            placeholder="Username"
            onChange={handleChange}
            style={inputStyle}
          />

          <input
            name="password"
            type="password"
            placeholder="Password"
            onChange={handleChange}
            style={inputStyle}
          />

          <button onClick={normalAuth} style={loginBtn}>
            Login
          </button>

          <div style={{ margin: "20px 0", color: "#94a3b8" }}>OR</div>

          <GoogleLogin onSuccess={handleGoogle} />
        </div>
      </div>

      {showPopup && (
        <div style={overlay}>
          <div style={popup}>
            <h2>🎉 Account Created</h2>
            <p>Save this User ID for future login</p>
            <div style={useridBox}>{newUserId}</div>
            <button
              style={loginBtn}
              onClick={() => navigate("/cloud-select")}
            >
              Continue
            </button>
          </div>
        </div>
      )}
    </>
  );
};

/* 🎨 STYLES (UNCHANGED) */
const card = {
  width: 380,
  padding: 40,
  borderRadius: 18,
  background: "rgba(255,255,255,0.08)",
  backdropFilter: "blur(14px)",
  boxShadow: "0 0 40px rgba(0,255,200,0.15)",
  border: "1px solid rgba(255,255,255,0.15)",
  textAlign: "center",
};

const inputStyle = {
  width: "100%",
  padding: 12,
  marginBottom: 15,
  borderRadius: 10,
  border: "1px solid rgba(255,255,255,0.2)",
  background: "rgba(0,0,0,0.3)",
  color: "#e5e7eb",
};

const loginBtn = {
  width: "100%",
  padding: 12,
  borderRadius: 10,
  border: "none",
  background: "linear-gradient(135deg,#00ffcc,#4ddcff)",
  fontWeight: 700,
  cursor: "pointer",
};

const overlay = {
  position: "fixed",
  inset: 0,
  background: "rgba(0,0,0,0.6)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
};

const popup = {
  width: 340,
  padding: 30,
  borderRadius: 16,
  background: "#020617",
  color: "#e5e7eb",
  textAlign: "center",
};

const useridBox = {
  margin: "15px 0",
  padding: "12px",
  borderRadius: 10,
  background: "#0f172a",
  fontWeight: 700,
};

export default Login;
