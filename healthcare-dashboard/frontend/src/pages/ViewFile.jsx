import { useLocation, useNavigate } from "react-router-dom";

const ViewFile = () => {
  const { state } = useLocation();
  const navigate = useNavigate();

  if (!state || !state.data) {
    return (
      <div style={{ padding: "30px" }}>
        <h3>No file data found</h3>
        <button onClick={() => navigate("/")}>⬅ Back</button>
      </div>
    );
  }

  const { title, data } = state;

  /* ⬇ Download file */
  const downloadFile = () => {
    const blob = new Blob([JSON.stringify(data, null, 2)], {
      type: "application/json",
    });

    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");

    const safeTitle = title.replace(/\s+/g, "-").toLowerCase();
    a.href = url;
    a.download = `${safeTitle}.json`;

    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div style={{ padding: "30px" }}>
      <h2>{title}</h2>

      <button onClick={downloadFile}>⬇ Download</button>{" "}
      <button onClick={() => navigate(-1)}>⬅ Back</button>

      <pre
        style={{
          marginTop: "20px",
          background: "#111",
          color: "#0f0",
          padding: "20px",
          borderRadius: "8px",
          maxHeight: "70vh",
          overflow: "auto",
        }}
      >
        {JSON.stringify(data, null, 2)}
      </pre>
    </div>
  );
};

export default ViewFile;
