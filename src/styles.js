export const layout = {
  wrapper: {
    display: "flex",
    minHeight: "100vh",
    background: "#f3f4f6",
    fontFamily: "Inter, sans-serif"
  },
  sidebar: {
    width: 230,
    background: "#111827",
    color: "white",
    padding: 20,
    display: "flex",
    flexDirection: "column"
  },
  content: {
    flex: 1,
    padding: 40
  }
};

export const card = {
  background: "white",
  padding: 24,
  borderRadius: 12,
  boxShadow: "0 6px 18px rgba(0,0,0,0.06)",
  marginBottom: 20
};

export const input = {
  padding: 10,
  borderRadius: 8,
  border: "1px solid #e5e7eb",
  marginRight: 8
};

export const primaryBtn = {
  padding: 10,
  borderRadius: 8,
  border: "none",
  background: "#2563eb",
  color: "white",
  cursor: "pointer",
  fontWeight: "600"
};

export const dangerBtn = {
  padding: 8,
  borderRadius: 6,
  border: "none",
  background: "#ef4444",
  color: "white",
  cursor: "pointer"
};