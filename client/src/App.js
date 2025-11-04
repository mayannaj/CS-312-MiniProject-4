import { BrowserRouter, Routes, Route, Link, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import Blog from "./components/Blog";
import Signup from "./components/Signup";
import Signin from "./components/Signin";
import "./App.css";

export default function App() {
  // set current signed in user
  const [currentUser, setCurrentUser] = useState(null);

  // load user data when app starts up
  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("currentUser"));
    if (storedUser) setCurrentUser(storedUser);
  }, []);

  // for navigating between routes
  const navigate = useNavigate();

  // handles signing out users
  const handleSignOut = () => {
    localStorage.removeItem("currentUser");
    setCurrentUser(null);
    navigate("/signin");
  };

  // render contents
  return (
    <div>
      {/* initialize navigation bar */}
      <nav>
        <Link to="/">Blogs</Link>
        <Link to="/signup">Sign Up</Link>
        <Link to="/signin">Sign In</Link>

        {/* show if user is signed in or not signed in */}
        <div className="user-controls">
          {currentUser ? (
            <>
              {/* display user that's signed in and a sign out button */}
              <span className="welcome-text">Welcome, {currentUser.user_id}</span>
              <button onClick={handleSignOut} className="signout-btn">
                Sign Out
              </button>
            </>
          ) : (
            // display if user is not signed in
            <span className="not-signed-in">Not signed in</span>
          )}
        </div>
      </nav>

      {/* define app routes for pages */}
      {/* includes blog page, signup, and signin */}
      <Routes>
        <Route path="/" element={<Blog />} />
        <Route path="/signup" element={<Signup />} />
        <Route
          path="/signin"
          element={<Signin onSignin={(u) => setCurrentUser(u)} />}
        />
      </Routes>
    </div>
  );
}
