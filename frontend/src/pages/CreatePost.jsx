import { useState } from "react";
import axiosClient from "../api/axiosClient";
import { useNavigate } from "react-router-dom";

export default function CreatePost() {
  const navigate = useNavigate();
  const [words, setWords] = useState(0);

  const [form, setForm] = useState({
    title: "",
    category: "",
    content: "",
  });

  const submit = async (e) => {
    e.preventDefault();
    await axiosClient.post("/posts", form);
    navigate("/dashboard");
  };

  return (
    <div className="create-post-wrapper">
      <div className="create-post-box">
        <h2 className="create-title">✍️ Write a New Post</h2>

        <form onSubmit={submit}>
          <input
            type="text"
            className="input-field"
            placeholder="Post Title"
            required
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
          />

          <select
            className="input-field"
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
          >
            <option value="" disabled>Select Category</option>
            <option>Technology</option>
            <option>Cloud & DevOps</option>
            <option>AI / ML</option>
            <option>Programming</option>
            <option>Tutorial</option>
          </select>

          <textarea
            rows="7"
            className="input-field"
            placeholder="Write your amazing content..."
            required
            value={form.content}
            onChange={(e) => {
              setForm({ ...form, content: e.target.value });
              const w = e.target.value.trim().split(/\s+/).filter(Boolean).length;
              setWords(w);
            }}
          />

          <div className="word-counter">{words} words</div>

          <button className="publish-btn" type="submit">
            Publish
          </button>
        </form>
      </div>
    </div>
  );
}
