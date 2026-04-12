import { useEffect, useState } from "react";
import { supabase } from "./supabase";
import logo from "./assets/pulsetext-logo.png";

import Auth from "./Auth";
import ContactsPage from "./ContactsPage";
import TemplatesPage from "./TemplatesPage";
import SMSPage from "./SMSPage";
import QRPage from "./QRPage";
import ListsPage from "./ListsPage";
import Dashboard from "./Dashboard";

export default function App() {
  const [session, setSession] = useState(null);
  const [page, setPage] = useState("Dashboard");

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
    });

    const { data: listener } = supabase.auth.onAuthStateChange(
      (_event, session) => setSession(session)
    );

    return () => listener.subscription.unsubscribe();
  }, []);

  async function logout() {
    await supabase.auth.signOut();
  }

  /* ================= AUTH PAGE ================= */

  if (!session) {
    return (
      <div style={styles.authPage}>
        <img src={logo} alt="PulseText" style={styles.authLogo} />
        <Auth />
      </div>
    );
  }

  /* ================= PAGE ROUTING ================= */

  let content;

  if (page === "Dashboard") content = <Dashboard />;
  if (page === "Contacts") content = <ContactsPage />;
  if (page === "Lists") content = <ListsPage />;
  if (page === "Templates") content = <TemplatesPage />;
  if (page === "Messages") content = <SMSPage />;
  if (page === "QR") content = <QRPage />;

  /* ================= MAIN APP ================= */

  return (
    <div style={styles.wrapper}>
      {/* Top Bar */}
      <div style={styles.topbar}>
        <img src={logo} alt="PulseText" style={styles.logo} />

        <button onClick={logout} style={styles.logoutBtn}>
          Logout
        </button>
      </div>

      {/* Navigation */}
      <div style={styles.nav}>
        {["Dashboard","Contacts","Lists","Templates","Messages","QR"].map(p => (
          <div
            key={p}
            onClick={() => setPage(p)}
            style={{
              ...styles.navItem,
              borderBottom:
                page === p
                  ? "3px solid #2563eb"
                  : "3px solid transparent",
              color: page === p ? "#2563eb" : "#374151"
            }}
          >
            {p}
          </div>
        ))}
      </div>

      {/* Page Content */}
      <div style={styles.content}>
        {content}
      </div>
    </div>
  );
}

const styles = {
  /* ---------- AUTH PAGE ---------- */

  authPage: {
    minHeight: "100vh",
    background: "#f3f4f6",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    padding: 24
  },

  authLogo: {
    height: 48,
    marginBottom: 40
  },

  /* ---------- APP ---------- */

  wrapper: {
    minHeight: "100vh",
    background: "#f9fafb",
    fontFamily: "Inter, system-ui, sans-serif"
  },

  topbar: {
    background: "white",
    padding: "14px 32px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    boxShadow: "0 1px 4px rgba(0,0,0,0.05)"
  },

  logo: {
    height: 56
  },

  logoutBtn: {
    background: "#ef4444",
    border: "none",
    padding: "8px 16px",
    borderRadius: 8,
    color: "white",
    cursor: "pointer"
  },

  nav: {
    display: "flex",
    background: "white",
    padding: "0 32px",
    gap: 28,
    borderBottom: "1px solid #e5e7eb"
  },

  navItem: {
    padding: "16px 0",
    cursor: "pointer",
    fontWeight: 500
  },

  content: {
    padding: 32,
    maxWidth: 1100,
    margin: "0 auto"
  }
};