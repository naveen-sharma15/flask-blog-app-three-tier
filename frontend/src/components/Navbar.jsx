import { Link } from "react-router-dom";
import { useContext, useEffect } from "react";
import { AuthContext } from "../context/AuthContext";

import "bootstrap/dist/css/bootstrap.min.css";

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);

  useEffect(() => {
    const toggle = document.getElementById("darkToggle");

    toggle.addEventListener("change", () => {
      document.body.classList.toggle("dark");
    });
  }, []);

  return (
    <nav className="navbar navbar-expand-lg shadow-sm">
      <div className="container">

        <Link className="navbar-brand" to="/">
          FlaskBlog
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#nav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="nav">
          <ul className="navbar-nav ms-auto">

            <li className="nav-item">
              <Link className="nav-link" to="/">Home</Link>
            </li>

            {user ? (
              <>
                <li className="nav-item">
                  <Link className="nav-link" to="/dashboard">Dashboard</Link>
                </li>

                <li className="nav-item">
                  <Link className="nav-link" to="/create">Write</Link>
                </li>

                <li className="nav-item">
                  <button
                    className="nav-link btn btn-link"
                    onClick={logout}
                    style={{ textDecoration: "none" }}
                  >
                    Logout
                  </button>
                </li>
              </>
            ) : (
              <>
                <li className="nav-item">
                  <Link className="nav-link" to="/login">Login</Link>
                </li>

                <li className="nav-item">
                  <Link className="nav-link" to="/signup">Get Started</Link>
                </li>
              </>
            )}

            <li className="nav-item ms-4">
              <div className="form-check form-switch">
                <input className="form-check-input" type="checkbox" id="darkToggle" />
              </div>
            </li>

          </ul>
        </div>
      </div>
    </nav>
  );
}
