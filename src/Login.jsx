import { useState } from "react";

export default function Login({ onLogin }) {
  const [pw, setPw] = useState("");
  const [err, setErr] = useState("");

  function submit(e) {
    e.preventDefault();

    if (pw === "soccer123") {
      onLogin();
    } else {
      setErr("Wrong password");
    }
  }

  return (
    <div style={{ padding: 40 }}>
      <h2>Admin Login</h2>

      <form onSubmit={submit}>
        <input
          type="password"
          placeholder="Password"
          value={pw}
          onChange={e => setPw(e.target.value)}
        />

        <br/><br/>
        <button type="submit">Login</button>
      </form>

      <p style={{ color: "red" }}>{err}</p>
    </div>
  );
}
