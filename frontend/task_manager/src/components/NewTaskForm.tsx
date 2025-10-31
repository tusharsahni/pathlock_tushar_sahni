import React, { useState } from "react";

type Props = { onAdd: (desc: string) => void };

export default function NewTaskForm({ onAdd }: Props) {
  const [desc, setDesc] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!desc.trim()) return;
    onAdd(desc.trim());
    setDesc("");
  };

  return (
    <form onSubmit={submit} style={{ display: "flex", gap: 8 }}>
      <input
        value={desc}
        onChange={(e) => setDesc(e.target.value)}
        placeholder="Add new task..."
        style={{ flex: 1, padding: 8, borderRadius: 6, border: "1px solid #e5e7eb" }}
      />
      <button type="submit" style={{ padding: "8px 12px", borderRadius: 6, background: "#2563eb", color: "#fff", border: "none" }}>
        Add
      </button>
    </form>
  );
}
