import React from "react";
import TaskList from "./components/TaskList";

export default function App() {
  return (
    <div style={{ padding: 16, display: "flex", justifyContent: "center" }}>
      <div style={{ width: 720 }}>
        <h1 style={{ fontSize: 22, marginBottom: 12 }}>Task Manager</h1>
        <TaskList />
      </div>
    </div>
  );
}
