import { useEffect, useState } from "react";
import { supabase } from "./supabase";
import { QRCodeCanvas } from "qrcode.react";

export default function QRPage() {
  const [lists, setLists] = useState([]);
  const [selectedList, setSelectedList] = useState("");

  useEffect(() => {
    loadLists();
  }, []);

  async function loadLists() {
    const { data } = await supabase
      .from("lists")
      .select("*")
      .order("created_at", { ascending: false });

    setLists(data || []);
  }

  const selectedListObj = lists.find(l => l.id === selectedList);

const formUrl = selectedList
  ? `${window.location.origin}/form?list=${selectedList}&name=${encodeURIComponent(selectedListObj?.name || "")}`
  : "";

  return (
    <div>
      <h2>QR Generator</h2>

      <select
        value={selectedList}
        onChange={e => setSelectedList(e.target.value)}
      >
        <option value="">Select List</option>
        {lists.map(l => (
          <option key={l.id} value={l.id}>
            {l.name}
          </option>
        ))}
      </select>

      <br /><br />

      {selectedList && (
        <>
          <QRCodeCanvas value={formUrl} size={220} />
          <p style={{ marginTop: 10 }}>
            {formUrl}
          </p>
        </>
      )}
    </div>
  );
}