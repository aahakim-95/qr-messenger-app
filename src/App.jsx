import { useState } from "react";
import { Link } from "react-router-dom";

function ContactsPage() {
  const raw = localStorage.getItem("contacts");
  const contacts = raw ? JSON.parse(raw) : [];

  if (contacts.length === 0) {
    return <div><h1>Contacts</h1><p>No contacts yet.</p></div>;
  }

  return (
    <div>
      <h1>Contacts</h1>
      {contacts.map(c => (
        <div key={c.id} style={{ border: "1px solid #ccc", padding: 10, margin: 10 }}>
          <div><strong>{c.name}</strong></div>
          <div>{c.phone}</div>
          <div>{c.list}</div>
        </div>
      ))}
    </div>
  );
}

function ListsPage() {
  const raw = localStorage.getItem("contacts");
  const contacts = raw ? JSON.parse(raw) : [];

  const groups = {};
  contacts.forEach(c => {
    const k = c.list || "Unassigned";
    if (!groups[k]) groups[k] = [];
    groups[k].push(c);
  });

  const names = Object.keys(groups);

  if (names.length === 0) {
    return <div><h1>Lists</h1><p>No lists yet.</p></div>;
  }

  return (
    <div>
      <h1>Lists</h1>
      {names.map(name => (
        <div key={name} style={{ border: "2px solid #444", padding: 10, margin: 10 }}>
          <strong>{name}</strong>
          {groups[name].map(m => (
            <div key={m.id}>{m.name}</div>
          ))}
        </div>
      ))}
    </div>
  );
}

function MessagesPage() {
  const raw = localStorage.getItem("contacts");
  const contacts = raw ? JSON.parse(raw) : [];

  const groups = {};
  contacts.forEach(c => {
    const k = c.list || "Unassigned";
    if (!groups[k]) groups[k] = [];
    groups[k].push(c);
  });

  const names = Object.keys(groups);

  const [listName, setListName] = useState(names[0] || "");
  const [text, setText] = useState("");
  const [status, setStatus] = useState("");

  async function sendSMS() {
    if (!listName || !text) {
      setStatus("Choose list and message");
      return;
    }

    const people = groups[listName];

    for (const p of people) {
      await fetch("https://qr-messenger-app.onrender.com/send-sms", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          to: p.phone,
          message: text
        })
      });
    }

    setStatus("SMS sent to " + people.length + " contacts ✅");
  }

  return (
    <div>
      <h1>Messages</h1>

      <div>
        <label>List</label><br/>
        <select value={listName} onChange={e => setListName(e.target.value)}>
          {names.map(n => <option key={n}>{n}</option>)}
        </select>
      </div>

      <br/>

      <textarea
        rows={4}
        style={{ width: 320 }}
        value={text}
        onChange={e => setText(e.target.value)}
      />

      <br/><br/>

      <button onClick={sendSMS}>Send SMS</button>

      {status && <p>{status}</p>}
    </div>
  );
}

const btnStyle = { width: "100%", padding: 8 };

export default function App() {
  const [page, setPage] = useState("Dashboard");

  let content = <h1>Dashboard</h1>;
  if (page === "Contacts") content = <ContactsPage />;
  if (page === "Lists") content = <ListsPage />;
  if (page === "Messages") content = <MessagesPage />;

  return (
    <div style={{ display: "flex", fontFamily: "sans-serif" }}>
      <div style={{
        width: 220,
        borderRight: "1px solid #ddd",
        padding: 12,
        display: "flex",
        flexDirection: "column",
        gap: 10
      }}>
        <button style={btnStyle} onClick={() => setPage("Dashboard")}>Dashboard</button>
        <button style={btnStyle} onClick={() => setPage("Contacts")}>Contacts</button>
        <button style={btnStyle} onClick={() => setPage("Lists")}>Lists</button>
        <button style={btnStyle} onClick={() => setPage("Messages")}>Messages</button>

        <Link to="/qr" style={{ width: "100%" }}>
          <button style={btnStyle}>QR Code</button>
        </Link>
      </div>

      <div style={{ padding: 20, flex: 1 }}>
        {content}
      </div>
    </div>
  );
}
