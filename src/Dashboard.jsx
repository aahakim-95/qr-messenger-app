import { useEffect, useState } from "react";
import { supabase } from "./supabase";
import PageLayout from "./components/PageLayout";

export default function Dashboard() {
  const [stats, setStats] = useState({
    contacts: 0,
    lists: 0,
    templates: 0
  });

  useEffect(() => {
    loadStats();
  }, []);

  async function loadStats() {
    const { count: contacts } = await supabase
      .from("contacts")
      .select("*", { count: "exact", head: true });

    const { count: lists } = await supabase
      .from("lists")
      .select("*", { count: "exact", head: true });

    const { count: templates } = await supabase
      .from("templates")
      .select("*", { count: "exact", head: true });

    setStats({
      contacts: contacts || 0,
      lists: lists || 0,
      templates: templates || 0
    });
  }

  return (
    <PageLayout title="Dashboard">
      <div style={grid}>
        <StatCard label="Contacts" value={stats.contacts} />
        <StatCard label="Lists" value={stats.lists} />
        <StatCard label="Templates" value={stats.templates} />
      </div>
    </PageLayout>
  );
}

function StatCard({ label, value }) {
  return (
    <div style={card}>
      <div style={valueStyle}>{value}</div>
      <div style={labelStyle}>{label}</div>
    </div>
  );
}

const grid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
  gap: 20
};

const card = {
  background: "white",
  padding: 24,
  borderRadius: 12,
  boxShadow: "0 2px 8px rgba(0,0,0,0.04)"
};

const valueStyle = {
  fontSize: 28,
  fontWeight: 600
};

const labelStyle = {
  color: "#6b7280",
  marginTop: 6
};