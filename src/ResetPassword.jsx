import { useState } from "react";
import { supabase } from "./supabase";

export default function ResetPassword() {
  const [password, setPassword] = useState("");
  const [done, setDone] = useState(false);

  async function updatePassword() {
    if (!password) {
      alert("Enter a new password");
      return;
    }

    const { error } = await supabase.auth.updateUser({
      password
    });

    if (error) alert(error.message);
    else setDone(true);
  }

  if (done) {
    return (
      <div style={{ padding: 40 }}>
        <h2>Password updated successfully ✅</h2>
      </div>
    );
  }

  return (
    <div style={{ padding: 40 }}>
      <h2>Set New Password</h2>

      <input
        type="password"
        placeholder="New password"
        value={password}
        onChange={e => setPassword(e.target.value)}
      />

      <br /><br />

      <button onClick={updatePassword}>
        Update Password
      </button>
    </div>
  );
}