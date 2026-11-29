
// Name: Abdul Haseeb
// Registration Number: 2500613

import { useState, useEffect, useCallback } from "react";

import { AuthProvider, useAuth } from "./context/AuthContext";
import { CourseProvider } from "./context/CourseContext";

import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";
import CoursesPage from "./pages/CoursesPage";
import MyCoursesPage from "./pages/MyCoursesPage";
import ManagePage from "./pages/ManagePage";

import Navbar from "./components/Navbar";
import Button from "./components/Button";

function Portal() {
  const { user, role, login, signup, logout } = useAuth();

  const [page, setPage] = useState("courses");
  const [authPage, setAuthPage] = useState("login");
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    document.title = user
      ? `${page} | Student Course Portal`
      : "Login | Student Course Portal";
  }, [user, page]);

  const handleLogout = useCallback(() => {
    logout();
    setPage("courses");
    setAuthPage("login");
  }, [logout]);

  const toggleTheme = () => {
    setTheme((currentTheme) =>
      currentTheme === "light" ? "dark" : "light"
    );
  };

  if (!user) {
    return (
      <div className={`app ${theme}-theme`}>
        {authPage === "login" ? (
          <>
            <LoginPage login={login} />

            <div className="auth-switch">
              <p>Don't have an account?</p>
              <Button onClick={() => setAuthPage("signup")}>
                Create Student Account
              </Button>
            </div>
          </>
        ) : (
          <SignupPage
            signup={signup}
            goToLogin={() => setAuthPage("login")}
          />
        )}

        <button className="theme-toggle" onClick={toggleTheme}>
          {theme === "light" ? "Dark Mode" : "Light Mode"}
        </button>
      </div>
    );
  }

  return (
    <div className={`app ${theme}-theme`}>
      <Navbar
        user={user}
        page={page}
        setPage={setPage}
        logout={handleLogout}
        theme={theme}
        setTheme={toggleTheme}
      />

      <main>
        {page === "courses" && <CoursesPage user={user} />}

        {page === "mycourses" && role === "student" && (
          <MyCoursesPage />
        )}

        {page === "manage" && role === "admin" && (
          <ManagePage />
        )}
      </main>
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <CourseProvider>
        <Portal />
      </CourseProvider>
    </AuthProvider>
  );
}

export default App;
