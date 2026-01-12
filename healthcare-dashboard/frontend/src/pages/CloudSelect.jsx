import { useNavigate } from "react-router-dom";
import { useState } from "react";

const CloudSelect = () => {
  const navigate = useNavigate();
  const [hovered, setHovered] = useState(null);

  const saveCloud = (provider) => {
    localStorage.setItem("cloud", provider);
    navigate("/dashboard");
  };

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background:
          "radial-gradient(circle at center,#020617,#020617,#020617,#022c22)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
      }}
    >
      {/* TITLE */}
      <h1
        style={{
          position: "absolute",
          top: "10%",
          fontSize: "3.2rem",
          fontWeight: 900,
          background:
            "linear-gradient(135deg,#00ffcc,#4ddcff,#7c7cff)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          textShadow: "0 0 60px rgba(0,255,200,0.6)",
        }}
      >
        Select Your Cloud
      </h1>

      {/* CLOUD CONTAINER */}
      <div
        style={{
          display: "flex",
          gap: "140px",
        }}
      >
        {/* 🌥️ GCP CLOUD */}
        <div
          onMouseEnter={() => setHovered("GCP")}
          onMouseLeave={() => setHovered(null)}
          onClick={() => saveCloud("GCP")}
          style={{
            width: 240,
            height: 240,
            borderRadius: "50%",
            cursor: "pointer",
            background:
              "radial-gradient(circle,#00ffcc55,#00ffaa22,#000)",
            boxShadow:
              hovered === "GCP"
                ? "0 0 120px rgba(0,255,200,0.9)"
                : "0 0 80px rgba(0,255,200,0.5)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            animation: "float 5s ease-in-out infinite",
            transition: "all 0.4s ease",
            transform:
              hovered === "GCP" ? "scale(1.15)" : "scale(1)",
          }}
        >
          <h2
            style={{
              fontSize: "2.4rem",
              fontWeight: 900,
              color: "#ccfffb",
              textShadow: "0 0 40px #00ffcc",
            }}
          >
            GCP
          </h2>
        </div>

        {/* ☁️ AZURE CLOUD */}
        <div
          onMouseEnter={() => setHovered("AZURE")}
          onMouseLeave={() => setHovered(null)}
          onClick={() => saveCloud("AZURE")}
          style={{
            width: 240,
            height: 240,
            borderRadius: "50%",
            cursor: "pointer",
            background:
              "radial-gradient(circle,#60a5fa55,#3b82f622,#000)",
            boxShadow:
              hovered === "AZURE"
                ? "0 0 120px rgba(96,165,250,0.9)"
                : "0 0 80px rgba(96,165,250,0.5)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            animation: "float 6s ease-in-out infinite",
            transition: "all 0.4s ease",
            transform:
              hovered === "AZURE" ? "scale(1.15)" : "scale(1)",
          }}
        >
          <h2
            style={{
              fontSize: "2.4rem",
              fontWeight: 900,
              color: "#e0f2fe",
              textShadow: "0 0 40px #60a5fa",
            }}
          >
            AZURE
          </h2>
        </div>
      </div>

      {/* FLOATING ANIMATION */}
      <style>{`
        @keyframes float {
          0% { transform: translateY(0); }
          50% { transform: translateY(-18px); }
          100% { transform: translateY(0); }
        }
      `}</style>
    </div>
  );
};

export default CloudSelect;
