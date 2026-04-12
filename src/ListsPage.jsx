import { useEffect, useState } from "react";
import { supabase } from "./supabase";

export default function ListsPage() {
  const [lists, setLists] = useState([]);
  const [name, setName] = useState("");

  useEffect(() => {
    load();
  }, []);

  async function load() {
    const { data, error } = await supabase
      .from("lists")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      console.error(error);
      return;
    }

    setLists(data || []);
  }

  async function add() {
    if (!name.trim()) return;

    const { data: { user } } = await supabase.auth.getUser();

    const { error } = await supabase.from("lists").insert({
      name,
      user_id: user.id
    });

    if (error) {
      alert(error.message);
      return;
    }

    setName("");
    load();
  }

  async function remove(id) {
    const { error } = await supabase
      .from("lists")
      .delete()
      .eq("id", id);

    if (error) {
      alert(error.message);
      return;
    }

    load();
  }

  return (
    <div>
      <h2>Lists</h2>

      <input
        placeholder="New list name"
        value={name}
        onChange={e => setName(e.target.value)}
      />

      <button onClick={add} style={{ marginLeft: 8 }}>
        Create List
      </button>

      {lists.map(l => (
        <div
          key={l.id}
          style={{
            background: "white",
            padding: 12,
            marginTop: 10,
            borderRadius: 8
          }}
        >
          {l.name}

          <button
            style={{ marginLeft: 10 }}
            onClick={() => remove(l.id)}
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}