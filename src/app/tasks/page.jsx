"use client";

import { useState } from "react";
import { createTask, getTasks } from "@/actions/task.actions";

export default function TasksPage({ projectId, tasksData }) {
  const [tasks, setTasks] = useState(tasksData || []);
  const [title, setTitle] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      const newTask = await createTask({
        project_id: projectId,
        title,
        assigned_to: "10831dae-b031-43d5-b8d5-6c6138f36bae"
      });
      setTasks([...tasks, newTask]);
      setTitle("");
    } catch (err) {
      alert(err.message);
    }
  }

  return (
    <div>
      <h1>Tasks</h1>
      <form onSubmit={handleSubmit}>
        <input
          placeholder="Task title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <button type="submit">Create Task</button>
      </form>

      <ul>
        {tasks.map((t) => (
          <li key={t.id}>{t.title}</li>
        ))}
      </ul>
    </div>
  );
}

// Server-side fetch
export async function getServerSideProps({ params }) {
  const tasksData = await getTasks(params.id);
  return { props: { tasksData, projectId: params.id } };
}
