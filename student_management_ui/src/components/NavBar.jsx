import { Link, useNavigate } from "react-router-dom";

function NavBar() {
  const navigate = useNavigate();

  const logout = () => {
    // localStorage.removeItem("token"); // if you're storing a token
    navigate("/");
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container">
        <Link className="navbar-brand" to="/dashboard">
          Student Management
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <Link className="nav-link" to="/dashboard">
                Dashboard
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/add-student">
                Add Student
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/view-students">
                View Students
              </Link>
            </li>

            <li className="nav-item">
              <button
                className="btn btn-danger ms-2"
                onClick={logout}
              >
                Logout
              </button>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default NavBar;