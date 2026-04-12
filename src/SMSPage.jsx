import { useEffect, useState } from "react";
import { supabase } from "./supabase";
import PageLayout from "./components/PageLayout";

export default function SMSPage() {

  const [lists, setLists] = useState([]);
  const [templates, setTemplates] = useState([]);
  const [contacts, setContacts] = useState([]);

  const [selectedList, setSelectedList] = useState("");
  const [selectedTemplate, setSelectedTemplate] = useState("");

  const [templateBody, setTemplateBody] = useState("");

  const [sending, setSending] = useState(false);
  const [results, setResults] = useState([]);

  useEffect(() => {
    loadLists();
    loadTemplates();
  }, []);

  useEffect(() => {
    if (selectedList) {
      loadContacts(selectedList);
    }
  }, [selectedList]);

  async function loadLists() {
    const { data } = await supabase
      .from("lists")
      .select("*")
      .order("created_at", { ascending: true });

    setLists(data || []);
  }

  async function loadTemplates() {
    const { data } = await supabase
      .from("templates")
      .select("*")
      .order("created_at", { ascending: true });

    setTemplates(data || []);
  }

  async function loadContacts(listId) {
    const { data } = await supabase
      .from("contacts")
      .select("*")
      .eq("list_id", listId);

    setContacts(data || []);
  }

  function handleTemplateChange(id) {

    setSelectedTemplate(id);

    const template = templates.find(
      t => String(t.id) === String(id)
    );

    if (!template) return;

    const message =
      template.body ||
      template.message ||
      template.text ||
      template.content ||
      "";

    setTemplateBody(message);
  }

  async function sendMessages() {

    if (!selectedList || !selectedTemplate) return;
    if (!templateBody) return;
    if (contacts.length === 0) return;

    setSending(true);
    setResults([]);

    const newResults = [];

    for (const contact of contacts) {

      try {

        const phone = contact.phone.startsWith("+")
          ? contact.phone
          : "+1" + contact.phone;

        const response = await fetch(
          "https://qr-messenger-app.onrender.com/send-sms",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json"
            },
            body: JSON.stringify({
              to: phone,
              message: templateBody
            })
          }
        );

        const data = await response.json();

        newResults.push({
          phone: contact.phone,
          success: data.ok
        });

      } catch (err) {

        newResults.push({
          phone: contact.phone,
          success: false
        });

      }

      setResults([...newResults]);
    }

    setSending(false);
  }

  return (

    <PageLayout title="Send Message">

      {/* LIST SELECT */}

      <div style={{ marginBottom: 20 }}>

        <label style={{ display: "block", marginBottom: 6 }}>
          Select List
        </label>

        <select
          value={selectedList}
          onChange={e => setSelectedList(e.target.value)}
          style={select}
        >

          <option value="">Choose List</option>

          {lists.map(l => (
            <option key={l.id} value={l.id}>
              {l.name}
            </option>
          ))}

        </select>

      </div>


      {/* TEMPLATE SELECT */}

      <div style={{ marginBottom: 20 }}>

        <label style={{ display: "block", marginBottom: 6 }}>
          Select Template
        </label>

        <select
          value={selectedTemplate}
          onChange={e => handleTemplateChange(e.target.value)}
          style={select}
        >

          <option value="">Choose Template</option>

          {templates.map(t => (
            <option key={t.id} value={t.id}>
              {t.title}
            </option>
          ))}

        </select>

      </div>


      {/* TEMPLATE PREVIEW */}

      {templateBody && (

        <div style={preview}>
          {templateBody}
        </div>

      )}


      {/* RECIPIENT COUNT */}

      <div style={{ marginBottom: 20 }}>
        <strong>Total Recipients:</strong> {contacts.length}
      </div>


      {/* SEND BUTTON */}

      <button
        onClick={sendMessages}
        disabled={sending}
        style={button}
      >
        {sending ? "Sending..." : "Send Message"}
      </button>


      {/* DELIVERY RESULTS */}

      {results.length > 0 && (

        <div style={{ marginTop: 30 }}>

          <h3>Delivery Status</h3>

          <table style={table}>

            <thead>
              <tr>
                <th style={th}>Phone</th>
                <th style={th}>Status</th>
              </tr>
            </thead>

            <tbody>

              {results.map((r, i) => (

                <tr key={i}>
                  <td style={td}>{r.phone}</td>
                  <td style={td}>
                    {r.success ? "✔ Delivered" : "❌ Failed"}
                  </td>
                </tr>

              ))}

            </tbody>

          </table>

        </div>

      )}

    </PageLayout>

  );
}

/* styles */

const select = {
  width: "100%",
  padding: 8,
  borderRadius: 6,
  border: "1px solid #ddd"
};

const preview = {
  padding: 15,
  background: "#f3f4f6",
  borderRadius: 8,
  marginBottom: 20
};

const button = {
  background: "#2563eb",
  color: "white",
  border: "none",
  padding: "10px 18px",
  borderRadius: 8,
  cursor: "pointer"
};

const table = {
  width: "100%",
  borderCollapse: "collapse"
};

const th = {
  textAlign: "left",
  padding: 10
};

const td = {
  padding: 10,
  borderTop: "1px solid #eee"
};