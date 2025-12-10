import { useContext, useEffect, useState } from "react";
import axiosClient from "../api/axiosClient";
import { AuthContext } from "../context/AuthContext";
import { Link } from "react-router-dom";

export default function Dashboard() {
  const { user } = useContext(AuthContext);
  const [data, setData] = useState({ user: {}, posts: [] });

  const [collapsed, setCollapsed] = useState(false);

  useEffect(() => {
    axiosClient.get("/dashboard").then((res) => {
      setData(res.data);
    });
  }, []);

  return (
    <div className="dashboard-container">

      {/* SIDEBAR */}
      <div className={collapsed ? "sidebar collapsed" : "sidebar"}>
        <div className="sidebar-header">
          <button className="toggle-btn" onClick={() => setCollapsed(!collapsed)}>
            ☰
          </button>
        </div>

        <img
          src={data.user.profile_image || "https://via.placeholder.com/120"}
          className="profile-img"
        />

        <div className="user-greeting">
          Hello, {data.user.name} 👋
        </div>

        <div className="sidebar-menu">
          <Link to="/dashboard" className="sidebar-item sidebar-active">
            <span>📊</span> <p>Dashboard</p>
          </Link>

          <Link to="/create" className="sidebar-item">
            <span>✍️</span> <p>Write Post</p>
          </Link>

          <Link to="/upload-profile" className="sidebar-item">
            <span>🖼️</span> <p>Edit Profile</p>
          </Link>

          <Link to="/" className="sidebar-item">
            <span>🏠</span> <p>Home</p>
          </Link>
        </div>
      </div>

      {/* MAIN CONTENT */}
      <div className="main-content">
        <h1 className="fw-bold mb-4">Dashboard</h1>

        <div className="stat-card">
          <h5>Total Posts</h5>
          <h2 className="fw-bold">{data.posts.length}</h2>
        </div>

        <h2 className="fw-bold mb-4">Your Posts</h2>

        <div className="row g-4">
          {data.posts.map((post) => (
            <div className="col-lg-6" key={post.id}>
              <div className="blog-card p-4 rounded-4 bg-white shadow-sm">
                <h4 className="fw-bold">{post.title}</h4>

                <div className="mt-3 d-flex">
                  <Link to={`/edit/${post.id}`} className="btn btn-primary me-2 flex-fill">
                    Edit
                  </Link>

                  <button
                    className="btn btn-danger flex-fill"
                    onClick={() => {
                      axiosClient.delete(`/posts/${post.id}`).then(() => {
                        window.location.reload();
                      });
                    }}
                  >
                    Delete
                  </button>
                </div>

              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
