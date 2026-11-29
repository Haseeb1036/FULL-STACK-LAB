
// Name: Abdul Haseeb
// Registration Number: 2500613

import Button from "./Button";

function Navbar({ user, page, setPage, logout, theme, setTheme }) {
  return (
    <nav className="navbar">
      <h2>Student Course Portal</h2>

      <div className="nav-links">
        <button
          className={page === "courses" ? "active" : ""}
          onClick={() => setPage("courses")}
        >
          Courses
        </button>

        {user.role === "student" && (
          <button
            className={page === "mycourses" ? "active" : ""}
            onClick={() => setPage("mycourses")}
          >
            My Courses
          </button>
        )}

        {user.role === "admin" && (
          <button
            className={page === "manage" ? "active" : ""}
            onClick={() => setPage("manage")}
          >
            Manage Courses
          </button>
        )}

        <button onClick={setTheme}>
          {theme === "light" ? "Dark Mode" : "Light Mode"}
        </button>

        <span>Welcome, {user.username}</span>

        <Button variant="danger" onClick={logout}>
          Logout
        </Button>
      </div>
    </nav>
  );
}

export default Navbar;
