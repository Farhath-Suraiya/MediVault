import { useLocation, useNavigate } from "react-router-dom";
import jsPDF from "jspdf";

const FileViewer = () => {
  const navigate = useNavigate();
  const { state } = useLocation();

  if (!state) {
    return <p style={{ color: "white" }}>No data to display</p>;
  }

  const { title, data } = state;

  const isFHIR =
    data?.resourceType === "Patient" ||
    data?.resourceType === "Bundle";

  /* ⬇ Download JSON / FHIR */
  const downloadFile = () => {
    const blob = new Blob([JSON.stringify(data, null, 2)], {
      type: "application/json",
    });

    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = isFHIR ? `${title}.fhir.json` : `${title}.json`;
    a.click();
  };

  /* 📄 Download PDF */
  const downloadPDF = () => {
    const doc = new jsPDF();
    doc.setFontSize(14);
    doc.text(title, 10, 10);

    doc.setFontSize(10);
    const content = JSON.stringify(data, null, 2);
    const lines = doc.splitTextToSize(content, 180);
    doc.text(lines, 10, 20);

    doc.save(`${title}.pdf`);
  };

  return (
    <div style={page}>
      <div style={card}>
        <h2 style={titleStyle}>{title}</h2>

        <div style={btnRow}>
          <button style={btnSecondary} onClick={() => navigate(-1)}>
            ⬅ Back
          </button>

          <button style={btnPrimary} onClick={downloadFile}>
            ⬇ Download {isFHIR ? "FHIR" : "JSON"}
          </button>

          <button style={btnPrimary} onClick={downloadPDF}>
            📄 Download PDF
          </button>
        </div>

        <pre style={codeBox}>
          {JSON.stringify(data, null, 2)}
        </pre>
      </div>
    </div>
  );
};

/* ================= STYLES ================= */

const page = {
  minHeight: "100vh",
  background: "linear-gradient(135deg,#020617,#022c22)",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  padding: "30px",
};

const card = {
  width: "100%",
  maxWidth: "900px",
  background: "#020617",
  padding: "25px",
  borderRadius: "16px",
  boxShadow: "0 0 40px rgba(0,255,136,0.2)",
};

const titleStyle = {
  color: "#e5e7eb",
  marginBottom: "20px",
};

const btnRow = {
  display: "flex",
  gap: "12px",
  flexWrap: "wrap",
  marginBottom: "20px",
};

const btnPrimary = {
  padding: "10px 16px",
  borderRadius: "8px",
  border: "none",
  background: "linear-gradient(135deg,#00ff88,#0088ff)",
  color: "#020617",
  fontWeight: "bold",
  cursor: "pointer",
};

const btnSecondary = {
  padding: "10px 16px",
  borderRadius: "8px",
  border: "1px solid #334155",
  background: "#020617",
  color: "#e5e7eb",
  cursor: "pointer",
};

const codeBox = {
  marginTop: "10px",
  padding: "16px",
  background: "#020617",
  border: "1px solid #334155",
  borderRadius: "10px",
  color: "#22c55e",
  maxHeight: "65vh",
  overflow: "auto",
  fontSize: "14px",
};

export default FileViewer;
