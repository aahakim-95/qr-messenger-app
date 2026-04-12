export default function PageLayout({ title, children }) {
  return (
    <div style={styles.page}>
      <div style={styles.header}>
        <h1 style={styles.title}>{title}</h1>
      </div>

      <div style={styles.card}>
        {children}
      </div>
    </div>
  );
}

const styles = {
  page: {
    paddingTop: 10
  },
  header: {
    marginBottom: 24
  },
  title: {
    fontSize: 24,
    fontWeight: 600,
    color: "#111827",
    margin: 0
  },
  card: {
    background: "white",
    borderRadius: 12,
    padding: 24,
    boxShadow: "0 2px 8px rgba(0,0,0,0.04)"
  }
};