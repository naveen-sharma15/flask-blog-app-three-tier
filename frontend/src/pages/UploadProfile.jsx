import { useState, useContext } from "react";
import axiosClient from "../api/axiosClient";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function UploadProfile() {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const [file, setFile] = useState(null);

  const submit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("profile", file);

    await axiosClient.post("/upload-profile", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });

    navigate("/dashboard");
  };

  return (
    <div className="container" style={{ maxWidth: "600px", padding: "60px 20px" }}>
      <div className="card shadow p-4">
        <h2 className="fw-bold mb-4 text-center">Upload Profile Picture</h2>

        <form onSubmit={submit}>
          <div className="mb-4">
            <label className="form-label fw-bold">Choose Image</label>
            <input
              type="file"
              accept="image/*"
              className="form-control"
              required
              onChange={(e) => setFile(e.target.files[0])}
            />
          </div>

          <button className="btn btn-primary w-100">Upload</button>
        </form>

        <button
          className="btn btn-link mt-4 w-100"
          onClick={() => navigate("/dashboard")}
        >
          ← Back to Dashboard
        </button>
      </div>
    </div>
  );
}
