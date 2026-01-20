"use client";
import { useState } from "react";
import Link from "next/link";
import { createProjectClient } from "@/actions/project.actions";

export default function ProjectsPage({ initialProjects }) {
  const [projects, setProjects] = useState(initialProjects || []);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    const newProject = await createProjectClient({ name, description });
    setProjects([...projects, newProject]);
    setName("");
    setDescription("");
  }

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Project name"
        />
        <input
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Description"
        />
        <button type="submit">Create</button>
      </form>

      <div>
        {projects.map((p) => (
          <div key={p.id} className="mb-1">
            <Link
              key={p.id}
              href={`/projects/${p.id}`}
              className="text-blue-600 hover:underline"
            >
              {p.name}
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
