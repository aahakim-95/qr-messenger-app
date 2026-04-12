import { useEffect, useState } from "react";
import { supabase } from "./supabase";

export default function FormPage() {

  const [listId, setListId] = useState("");
  const [listName, setListName] = useState("");
  const [ownerId, setOwnerId] = useState("");

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [consent, setConsent] = useState(false);

  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    loadList();
  }, []);

  async function loadList() {

    const params = new URLSearchParams(window.location.search);

    const id = params.get("list");
    const nameParam = params.get("name");

    if (!id) return;

    setListId(id);
    setListName(nameParam ? decodeURIComponent(nameParam) : "");

    const { data, error } = await supabase
      .from("lists")
      .select("*")
      .eq("id", id)
      .single();

    if (error || !data) {
      console.error("List lookup failed", error);
      return;
    }

    setOwnerId(data.user_id);
  }

  async function handleSubmit(e) {

    e.preventDefault();

    if (!name || !phone || !consent) {
      alert("Please complete the form.");
      return;
    }

    if (!ownerId) {
      alert("Unable to find list owner.");
      return;
    }

    const formattedPhone = phone.startsWith("+")
      ? phone
      : "+1" + phone;

    const { error } = await supabase
      .from("contacts")
      .insert({
        name: name,
        phone: formattedPhone,
        list_id: listId,
        user_id: ownerId,
        consent: true
      });

    if (error) {
      console.error(error);
      alert("Error saving contact.");
      return;
    }

    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div style={successWrapper}>
        <h2>✅ You're Subscribed!</h2>
        <p>You will now receive updates from <b>{listName}</b>.</p>
      </div>
    );
  }

  return (
    <div style={wrapper}>
      <div style={card}>

        <h2 style={{ marginBottom: 10 }}>
          Join {listName}
        </h2>

        <p style={{ marginBottom: 25 }}>
          Enter your info to receive text updates.
        </p>

        <form onSubmit={handleSubmit}>

          <input
            placeholder="Your Name"
            value={name}
            onChange={e => setName(e.target.value)}
            style={input}
          />

          <input
            placeholder="Phone Number"
            value={phone}
            onChange={e => setPhone(e.target.value)}
            style={input}
          />

          <label style={consentLabel}>

            <input
              type="checkbox"
              checked={consent}
              onChange={e => setConsent(e.target.checked)}
            />

            <span>
              I agree to receive SMS updates. Reply STOP to unsubscribe.
            </span>

          </label>

          <button type="submit" style={button}>
            Subscribe
          </button>

        </form>

      </div>
    </div>
  );
}

/* styles */

const wrapper = {
  minHeight: "100vh",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  background: "#f9fafb"
};

const card = {
  background: "white",
  padding: 35,
  borderRadius: 12,
  boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
  width: 350
};

const input = {
  width: "100%",
  padding: 10,
  marginBottom: 15,
  borderRadius: 6,
  border: "1px solid #ddd"
};

const consentLabel = {
  display: "flex",
  gap: 10,
  fontSize: 14,
  marginBottom: 20
};

const button = {
  width: "100%",
  padding: 12,
  borderRadius: 8,
  border: "none",
  background: "#2563eb",
  color: "white",
  cursor: "pointer"
};

const successWrapper = {
  minHeight: "100vh",
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  alignItems: "center",
  textAlign: "center",
  background: "#f9fafb"
};