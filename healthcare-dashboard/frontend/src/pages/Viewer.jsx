import { useLocation, useNavigate } from "react-router-dom";

const Viewer = () => {
  const navigate = useNavigate();
  const { state } = useLocation();

  if (!state) {
    return <p>No data to display</p>;
  }

  const { title, data } = state;

  return (
    <div style={{ padding: "30px" }}>
      <h2>{title}</h2>

      <button onClick={() => navigate(-1)}>⬅ Back</button>

      <pre
        style={{
          background: "#f4f4f4",
          padding: "20px",
          marginTop: "20px",
          borderRadius: "8px",
          maxHeight: "500px",
          overflow: "auto",
        }}
      >
        {JSON.stringify(data, null, 2)}
      </pre>
    </div>
  );
};

export default Viewer;
