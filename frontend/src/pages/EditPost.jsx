import { useEffect, useState } from "react";
import axiosClient from "../api/axiosClient";
import { useNavigate, useParams } from "react-router-dom";

export default function EditPost() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    content: "",
  });

  useEffect(() => {
    axiosClient.get(`/posts/${id}`).then((res) => {
      setForm({
        title: res.data.title,
        content: res.data.content,
      });
    });
  }, [id]);

  const submit = async (e) => {
    e.preventDefault();
    await axiosClient.put(`/posts/${id}`, form);
    navigate("/dashboard");
  };

  return (
    <div className="form-box">
      <h2 className="fw-bold mb-4">Edit Post</h2>

      <form onSubmit={submit}>
        <input
          type="text"
          className="form-control mb-3"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          required
        />

        <textarea
          rows="8"
          className="form-control mb-3"
          value={form.content}
          onChange={(e) => setForm({ ...form, content: e.target.value })}
          required
        />

        <button className="btn btn-primary w-100">Save Changes</button>
      </form>
    </div>
  );
}
