import React, { useEffect, useState } from "react";
import API from "../api";
import { TaskDto } from "../types";
import TaskItem from "./TaskItem";
import NewTaskForm from "./NewTaskForm";

export default function TaskList() {
  const [tasks, setTasks] = useState<TaskDto[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchTasks = async () => {
    try {
      setLoading(true);
      const res = await API.get<TaskDto[]>("/tasks");
      setTasks(res.data);
    } catch (err) {
      setError("Failed to load tasks");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const addTask = async (description: string) => {
    try {
      const res = await API.post<TaskDto>("/tasks", { description });
      setTasks(prev => [res.data, ...prev]);
    } catch {
      setError("Failed to add task");
    }
  };

  const toggleTask = async (id: string) => {
    try {
      await API.put(`/tasks/${id}/toggle`);
      setTasks(prev => prev.map(t => (t.id === id ? { ...t, isCompleted: !t.isCompleted } : t)));
    } catch {
      setError("Failed to update task");
    }
  };

  const deleteTask = async (id: string) => {
    try {
      await API.delete(`/tasks/${id}`);
      setTasks(prev => prev.filter(t => t.id !== id));
    } catch {
      setError("Failed to delete task");
    }
  };

  return (
    <div style={{ background: "#fff", padding: 16, borderRadius: 8, boxShadow: "0 1px 3px rgba(0,0,0,0.1)" }}>
      <NewTaskForm onAdd={addTask} />
      {loading && <p>Loading...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}
      <ul style={{ listStyle: "none", padding: 0, marginTop: 8 }}>
        {tasks.map(task => (
          <TaskItem key={task.id} task={task} onToggle={toggleTask} onDelete={deleteTask} />
        ))}
        {tasks.length === 0 && !loading && <li style={{ color: "#6b7280" }}>No tasks yet. Add one above.</li>}
      </ul>
    </div>
  );
}
