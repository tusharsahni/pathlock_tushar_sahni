import React from "react";
import { TaskDto } from "../types";

type Props = {
  task: TaskDto;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
};

export default function TaskItem({ task, onToggle, onDelete }: Props) {
  return (
    <li style={{ display: "flex", justifyContent: "space-between", gap: 8, padding: "8px 0", borderBottom: "1px solid #eef2f7" }}>
      <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
        <input type="checkbox" checked={task.isCompleted} onChange={() => onToggle(task.id)} />
        <span style={{ textDecoration: task.isCompleted ? "line-through" : "none" }}>{task.description}</span>
      </div>
      <div>
        <button onClick={() => onDelete(task.id)} style={{ background: "transparent", border: "none", color: "#ef4444", cursor: "pointer" }}>
          Delete
        </button>
      </div>
    </li>
  );
}
