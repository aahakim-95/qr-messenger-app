import { useEffect, useState } from "react";
import { supabase } from "./supabase";
import PageLayout from "./components/PageLayout";

export default function ContactsPage() {
  const [contacts, setContacts] = useState([]);
  const [lists, setLists] = useState([]);
  const [selectedList, setSelectedList] = useState("all");

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [manualList, setManualList] = useState("");

  useEffect(() => {
    load();
  }, []);

  async function load() {
    const { data: userData } = await supabase.auth.getUser();

    if (!userData?.user) return;

    const userId = userData.user.id;

    // Load contacts (NO JOIN)
    const { data: contactData, error: contactError } = await supabase
      .from("contacts")
      .select("*")
      .eq("user_id", userId)
      .order("created_at", { ascending: false });

    if (contactError) {
      console.error(contactError);
    }

    // Load lists
    const { data: listData, error: listError } = await supabase
      .from("lists")
      .select("*")
      .eq("user_id", userId)
      .order("created_at", { ascending: true });

    if (listError) {
      console.error(listError);
    }

    setContacts(contactData || []);
    setLists(listData || []);
  }

  async function addContact() {
    if (!name || !phone || !manualList) {
      alert("Fill all fields");
      return;
    }

    const { data: userData } = await supabase.auth.getUser();

    const selected = lists.find(l => l.id === manualList);

    const { error } = await supabase.from("contacts").insert({
      name,
      phone,
      list: selected?.name,
      list_id: manualList,
      user_id: userData.user.id
    });

    if (error) {
      alert(error.message);
      return;
    }

    setName("");
    setPhone("");
    setManualList("");

    load();
  }

  async function remove(id) {
    await supabase
      .from("contacts")
      .delete()
      .eq("id", id);

    load();
  }

  const filtered =
    selectedList === "all"
      ? contacts
      : contacts.filter(c => c.list_id === selectedList);

  function exportCSV() {
    if (filtered.length === 0) {
      alert("No contacts to export");
      return;
    }

    const rows = [
      ["Name", "Phone", "List"],
      ...filtered.map(c => [
        c.name,
        c.phone,
        c.list || ""
      ])
    ];

    const csvContent =
      "data:text/csv;charset=utf-8," +
      rows.map(r => r.join(",")).join("\n");

    const encodedUri = encodeURI(csvContent);

    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "contacts_export.csv");

    document.body.appendChild(link);
    link.click();
  }

  return (
    <PageLayout title="Contacts">

      {/* Manual Add */}
      <div style={section}>
        <h3 style={subheading}>Add Contact</h3>

        <div style={row}>
          <input
            placeholder="Name"
            value={name}
            onChange={e => setName(e.target.value)}
            style={input}
          />

          <input
            placeholder="Phone"
            value={phone}
            onChange={e => setPhone(e.target.value)}
            style={input}
          />

          <select
            value={manualList}
            onChange={e => setManualList(e.target.value)}
            style={input}
          >
            <option value="">Select List</option>
            {lists.map(l => (
              <option key={l.id} value={l.id}>
                {l.name}
              </option>
            ))}
          </select>

          <button onClick={addContact} style={primaryBtn}>
            Add
          </button>
        </div>
      </div>

      {/* Filter + Export */}
      <div style={{ ...section, marginTop: 30 }}>
        <div style={row}>
          <select
            value={selectedList}
            onChange={e => setSelectedList(e.target.value)}
            style={input}
          >
            <option value="all">All Lists</option>
            {lists.map(l => (
              <option key={l.id} value={l.id}>
                {l.name}
              </option>
            ))}
          </select>

          <button onClick={exportCSV} style={secondaryBtn}>
            Export CSV
          </button>
        </div>
      </div>

      {/* Table */}
      <table style={table}>
        <thead>
          <tr>
            <th style={th}>Name</th>
            <th style={th}>Phone</th>
            <th style={th}>List</th>
            <th style={th}></th>
          </tr>
        </thead>

        <tbody>
          {filtered.map(c => (
            <tr key={c.id}>
              <td style={td}>{c.name}</td>
              <td style={td}>{c.phone}</td>
              <td style={td}>
  {c.list || lists.find(l => String(l.id) === String(c.list_id))?.name}
</td>
              <td style={td}>
                <button
                  style={dangerBtn}
                  onClick={() => remove(c.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

    </PageLayout>
  );
}

/* ---------- Styles ---------- */

const section = { marginBottom: 20 };
const subheading = { marginBottom: 12 };

const row = {
  display: "flex",
  gap: 10,
  flexWrap: "wrap"
};

const input = {
  padding: 8,
  borderRadius: 6,
  border: "1px solid #ddd"
};

const primaryBtn = {
  background: "#2563eb",
  color: "white",
  border: "none",
  padding: "8px 14px",
  borderRadius: 6,
  cursor: "pointer"
};

const secondaryBtn = {
  background: "#111827",
  color: "white",
  border: "none",
  padding: "8px 14px",
  borderRadius: 6,
  cursor: "pointer"
};

const dangerBtn = {
  background: "#ef4444",
  color: "white",
  border: "none",
  padding: "6px 10px",
  borderRadius: 6,
  cursor: "pointer"
};

const table = {
  width: "100%",
  borderCollapse: "collapse",
  marginTop: 20
};

const th = {
  textAlign: "left",
  padding: 12
};

const td = {
  padding: 12,
  borderTop: "1px solid #eee"
};