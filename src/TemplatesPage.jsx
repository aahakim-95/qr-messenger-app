import { useEffect, useState } from "react";
import { supabase } from "./supabase";

export default function TemplatesPage() {
  const [rows, setRows] = useState([]);
  const [title, setTitle] = useState("");
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    load();
  }, []);

  async function load() {
    setLoading(true);

    const { data } = await supabase
      .from("templates")
      .select("*")
      .order("created_at", { ascending: false });

    setRows(data || []);
    setLoading(false);
  }

  async function add() {
    if (!title.trim() || !text.trim()) {
      alert("Title and message required");
      return;
    }

    const { data: { user } } = await supabase.auth.getUser();

    await supabase.from("templates").insert({
      title,
      text,
      user_id: user.id
    });

    setTitle("");
    setText("");
    load();
  }

  async function remove(id) {
    await supabase.from("templates").delete().eq("id", id);
    load();
  }

  if (loading) return <p>Loading templates…</p>;

  return (
    <div>
      <h2>Templates</h2>

      <p>Title</p>
      <input
        value={title}
        onChange={e => setTitle(e.target.value)}
        style={{ width: 360 }}
      />

      <p style={{ marginTop: 10 }}>Message</p>
      <textarea
        rows={4}
        style={{ width: 360 }}
        value={text}
        onChange={e => setText(e.target.value)}
      />

      <br/><br/>
      <button onClick={add}>
        Save Template
      </button>

      {rows.map(t => (
        <div key={t.id} style={{
          background: "white",
          padding: 12,
          marginTop: 12,
          borderRadius: 8,
          boxShadow: "0 1px 3px rgba(0,0,0,0.1)"
        }}>
          <strong>{t.title}</strong>
          <p>{t.text}</p>

          <button onClick={() => remove(t.id)}>
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}
