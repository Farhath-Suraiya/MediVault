import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));
  const cloud = localStorage.getItem("cloud");

  const [patients, setPatients] = useState([]);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedPatient, setSelectedPatient] = useState(null);

  useEffect(() => {
    if (!user || !cloud) {
      navigate("/login");
      return;
    }

    fetch(`http://localhost:5000/api/patients/${cloud}/${user.userId}`)
      .then((res) => res.json())
      .then(setPatients)
      .catch(console.error);
  }, []);

  /* ❌ DELETE PATIENT (OPEN MODAL) */
  const deletePatient = (patient) => {
    setSelectedPatient(patient);
    setShowDeleteModal(true);
  };

  /* ✅ CONFIRM DELETE */
  const confirmDelete = async () => {
    await fetch(
      `http://localhost:5000/api/patients/${selectedPatient._id}`,
      { method: "DELETE" }
    );

    setPatients(patients.filter((p) => p._id !== selectedPatient._id));
    setShowDeleteModal(false);
    setSelectedPatient(null);
  };

  /* ❎ CANCEL DELETE */
  const cancelDelete = () => {
    setShowDeleteModal(false);
    setSelectedPatient(null);
  };

  /* 📄 JSON */
  const exportJSON = (patient) => {
    navigate("/view-file", {
      state: {
        title: `${patient.name} – JSON`,
        data: patient,
      },
    });
  };

  /* 🏥 FHIR */
  const exportFHIR = (patient) => {
    const fhirData = {
      resourceType: "Patient",
      id: patient._id,
      name: [{ text: patient.name }],
      gender: "unknown",
      extension: [
        { url: "age", valueString: patient.age },
        { url: "visitDate", valueDate: patient.visitDate },
        { url: "diagnosis", valueString: patient.diagnosis || "N/A" },
        { url: "treatment", valueString: patient.treatment || "N/A" },
      ],
    };

    navigate("/view-file", {
      state: {
        title: `${patient.name} – FHIR`,
        data: fhirData,
      },
    });
  };

  const exportAllJSON = () => {
    navigate("/view-file", {
      state: { title: `All Patients – ${cloud}`, data: patients },
    });
  };

  const exportAllFHIR = () => {
    const bundle = {
      resourceType: "Bundle",
      type: "collection",
      entry: patients.map((p) => ({
        resource: {
          resourceType: "Patient",
          id: p._id,
          name: [{ text: p.name }],
          extension: [
            { url: "age", valueString: p.age },
            { url: "diagnosis", valueString: p.diagnosis },
            { url: "treatment", valueString: p.treatment },
          ],
        },
      })),
    };

    navigate("/view-file", {
      state: { title: `FHIR Bundle – ${cloud}`, data: bundle },
    });
  };

  const logout = () => {
    localStorage.clear();
    navigate("/login");
  };

  const glow =
    cloud === "GCP"
      ? "0 0 40px rgba(0,255,200,0.6)"
      : "0 0 40px rgba(96,165,250,0.6)";

  return (
    <div style={page}>
      {/* HEADER */}
      <div style={header}>
        <div>
          <h1 style={{ ...title, textShadow: glow }}>
            🏥 {cloud} Dashboard
          </h1>
          <p style={{ opacity: 0.8 }}>
            Logged in as <b>{user.name}</b>
          </p>
        </div>

        <button onClick={logout} style={logoutBtn}>
          🚪 Logout
        </button>
      </div>

      {/* ACTION BUTTONS */}
      <div style={actions}>
        <button style={btnPrimary} onClick={() => navigate("/add-patient")}>
          ➕ Add Patient
        </button>
        <button style={btnSecondary} onClick={exportAllJSON}>
          📦 View All JSON
        </button>
        <button style={btnSecondary} onClick={exportAllFHIR}>
          🏥 View All FHIR
        </button>
      </div>

      {/* PATIENT TABLE */}
      <div style={{ ...card, boxShadow: glow }}>
        <h3 style={{ marginBottom: 20 }}>Patient Records</h3>

        {patients.length === 0 ? (
          <p style={{ opacity: 0.7 }}>No patient records found.</p>
        ) : (
          <table width="100%" cellPadding="14" style={table}>
            <thead>
              <tr>
                <th align="left">Name</th>
                <th align="left">Age</th>
                <th align="left">Visit Date</th>
                <th align="left">Actions</th>
              </tr>
            </thead>
            <tbody>
              {patients.map((p) => (
                <tr key={p._id} style={row}>
                  <td>{p.name}</td>
                  <td>{p.age}</td>
                  <td>{p.visitDate}</td>
                  <td>
                    <button style={miniBtn} onClick={() => exportJSON(p)}>
                      JSON
                    </button>{" "}
                    <button style={miniBtn} onClick={() => exportFHIR(p)}>
                      FHIR
                    </button>{" "}
                    <button
                      style={miniBtnDanger}
                      onClick={() => deletePatient(p)}
                    >
                      ❌
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* 🔴 DELETE CONFIRMATION MODAL */}
      {showDeleteModal && (
        <div style={modalOverlay}>
          <div style={modalBox}>
            <h3>Confirm Deletion</h3>
            <p>
              Delete <b>{selectedPatient.name}</b>? <br />
              This action cannot be undone.
            </p>

            <div style={{ marginTop: 20, display: "flex", gap: 10 }}>
              <button style={btnSecondary} onClick={cancelDelete}>
                Cancel
              </button>
              <button style={btnPrimary} onClick={confirmDelete}>
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

/* ===== STYLES (unchanged) ===== */

const page = {
  minHeight: "100vh",
  padding: "30px 40px",
  background: "radial-gradient(circle at top,#020617,#020617)",
  color: "#e5e7eb",
  fontFamily: "Segoe UI, sans-serif",
};

const header = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  marginBottom: 30,
};

const title = { fontSize: "2.6rem", fontWeight: 900 };
const actions = { display: "flex", gap: 15, marginBottom: 30 };
const card = { background: "#020617", borderRadius: 14, padding: 20 };
const table = { borderCollapse: "collapse" };
const row = { borderTop: "1px solid #1f2937" };

const btnPrimary = {
  padding: "12px 18px",
  borderRadius: 10,
  background: "linear-gradient(135deg,#00ffcc,#4ddcff)",
  border: "none",
  fontWeight: 700,
  cursor: "pointer",
};

const btnSecondary = {
  padding: "12px 18px",
  borderRadius: 10,
  background: "#020617",
  border: "1px solid #334155",
  color: "#e5e7eb",
  cursor: "pointer",
};

const logoutBtn = {
  padding: "8px 14px",
  height: 40,
  borderRadius: 8,
  background: "#7f1d1d",
  border: "none",
  color: "#fff",
  cursor: "pointer",
};

const miniBtn = {
  padding: "6px 10px",
  borderRadius: 8,
  border: "none",
  background: "#1f2937",
  color: "#e5e7eb",
  cursor: "pointer",
};

const miniBtnDanger = { ...miniBtn, background: "#7f1d1d" };

const modalOverlay = {
  position: "fixed",
  inset: 0,
  background: "rgba(0,0,0,0.6)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  zIndex: 1000,
};

const modalBox = {
  background: "#020617",
  padding: 30,
  borderRadius: 14,
  width: 320,
  textAlign: "center",
};

export default Dashboard;
