import { useState } from "react";

export default function FormPage() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    const data = new FormData(e.target);

    const contact = {
      id: Date.now(),
      name: data.get("name"),
      phone: data.get("phone"),
      list: data.get("list"),
      tags: [],
      created: new Date().toISOString()
    };

    const existing = JSON.parse(localStorage.getItem("contacts") || "[]");
    existing.push(contact);
    localStorage.setItem("contacts", JSON.stringify(existing));

    setSubmitted(true);
  }

  if (submitted) {
    return <h2 style={{ padding: 40 }}>Thanks — registered ✅</h2>;
  }

  return (
    <form onSubmit={handleSubmit} style={{ padding: 40 }}>
      <h2>Join List</h2>

      <input name="name" placeholder="Name" required />
      <br/><br/>

      <input name="phone" placeholder="Phone" required />
      <br/><br/>

      <select name="list">
        <option value="General">General</option>
        <option value="Event">Event</option>
        <option value="Customers">Customers</option>
      </select>

      <br/><br/>

      <label>
        <input type="checkbox" required />
        I agree to receive SMS messages
      </label>

      <br/><br/>

      <button type="submit">Submit</button>
    </form>
  );
}
