import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Signin({ onSignin }) {
  const [msg, setMsg] = useState("");
  const navigate = useNavigate();

  // handle sign in forms submissions
  const handleSubmit = (e) => {
    e.preventDefault();

    // get user's input from the form fields
    const data = {
      user_id: e.target.user_id.value,
      password: e.target.password.value,
    };

    // send POST request to backend
    fetch("http://localhost:8000/signin", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    })
      .then((res) => res.json())
      .then((res) => {
        if (res.user) {
          // save signed-in user info
          localStorage.setItem("currentUser", JSON.stringify(res.user));
          onSignin && onSignin(res.user);
          
          // display sign in success to user
          setMsg("Sign in successful");
          navigate("/");
        } else {
          // show error message to user if invalid credentials
          setMsg(res.error || "Sign in failed");
        }
      })
      .catch(() => setMsg("Network error"));
  };

  // render sign in form
  return (
    <div style={{ padding: 20 }}>
      <h1>Sign In</h1>
      <form onSubmit={handleSubmit}>
        <input name="user_id" placeholder="User ID" required /><br />
        <input type="password" name="password" placeholder="Password" required /><br />
        <button type="submit">Sign In</button>
      </form>
      <p>{msg}</p>
    </div>
  );
}
