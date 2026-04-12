import { useState } from "react";
import { supabase } from "./supabase";

export default function Auth() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSignup, setIsSignup] = useState(false);

  async function handleAuth(e) {
    e.preventDefault();

    if (isSignup) {
      await supabase.auth.signUp({ email, password });
      alert("Check your email to confirm signup.");
    } else {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password
      });
      if (error) alert(error.message);
    }
  }

  async function handleReset() {
    if (!email) {
      alert("Enter your email first.");
      return;
    }

    await supabase.auth.resetPasswordForEmail(email);
    alert("Password reset email sent.");
  }

  return (
    <div style={styles.card}>
      <h2 style={styles.heading}>
        {isSignup ? "Create Account" : "Login"}
      </h2>

      <form onSubmit={handleAuth}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          style={styles.input}
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          style={styles.input}
          required
        />

        <button type="submit" style={styles.primaryBtn}>
          {isSignup ? "Sign Up" : "Login"}
        </button>
      </form>

      <div style={{ marginTop: 15 }}>
        <button
          onClick={() => setIsSignup(!isSignup)}
          style={styles.linkBtn}
        >
          {isSignup
            ? "Already have an account?"
            : "Create account"}
        </button>

        <br />

        <button onClick={handleReset} style={styles.linkBtn}>
          Forgot password?
        </button>
      </div>
    </div>
  );
}

const styles = {
  card: {
    background: "white",
    padding: 40,
    borderRadius: 14,
    boxShadow: "0 20px 40px rgba(0,0,0,0.08)",
    width: "100%",
    maxWidth: 420
  },

  heading: {
    marginBottom: 24
  },

  input: {
    width: "100%",
    padding: 12,
    marginBottom: 16,
    borderRadius: 8,
    border: "1px solid #e5e7eb",
    fontSize: 14
  },

  primaryBtn: {
    width: "100%",
    padding: 12,
    borderRadius: 8,
    border: "none",
    background: "#2563eb",
    color: "white",
    fontWeight: 500,
    cursor: "pointer"
  },

  linkBtn: {
    background: "none",
    border: "none",
    color: "#2563eb",
    cursor: "pointer",
    padding: 0,
    marginTop: 6
  }
};