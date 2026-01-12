import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

const ViewPatient = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [patient, setPatient] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:5000/patients/${id}`)
      .then(res => res.json())
      .then(data => setPatient(data))
      .catch(err => console.error(err));
  }, [id]);

  if (!patient) return <p>Loading...</p>;

  return (
    <div style={{ padding: "30px" }}>
      <h2>Patient Details</h2>

      <p><b>Name:</b> {patient.name}</p>
      <p><b>Age:</b> {patient.age}</p>
      <p><b>Gender:</b> {patient.gender}</p>
      <p><b>Diagnosis:</b> {patient.diagnosis}</p>
      <p><b>Treatment:</b> {patient.treatment}</p>
      <p><b>Visit Date:</b> {patient.visitDate}</p>

      <button onClick={() => navigate("/dashboard")}>
        ⬅ Back
      </button>
    </div>
  );
};

export default ViewPatient;
