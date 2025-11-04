import { useState } from "react";

export default function Signup() {
  const [msg, setMsg] = useState("");

  // handle sign up form submissions
  const handleSubmit = (e) => {
    e.preventDefault();

    // get form field values
    const data = {
      user_id: e.target.user_id.value,
      password: e.target.password.value,
      name: e.target.name.value,
    };

    // send POST request to backend
    fetch("http://localhost:8000/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    })
      .then(res => res.json())
      // display success message or error from backend
      .then((res) => setMsg(res.message || res.error))
      .catch(() => setMsg("Network error"));
  };

  // render sign up form
  return (
    <div style={{ padding: 20 }}>
      <h1>Sign Up</h1>
      <form onSubmit={handleSubmit}>
        <input name="user_id" placeholder="User ID" required /><br/>
        <input type="password" name="password" placeholder="Password" required /><br/>
        <input name="name" placeholder="Name" required /><br/>
        <button type="submit">Sign Up</button>
      </form>
      <p>{msg}</p>
    </div>
  );
}
