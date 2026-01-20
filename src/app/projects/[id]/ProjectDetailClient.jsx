"use client";

export default function ProjectDetailClient({ project, tasks }) {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-2">{project.name}</h1>
      <p className="mb-4">{project.description}</p>
      <h2 className="text-xl font-semibold mb-2">Tasks</h2>
      {tasks.length === 0 && <p>No tasks yet</p>}
      <ul>
        {tasks.map((t) => (
          <li key={t.id}>
            {t.title} [{t.status}]
          </li>
        ))}
      </ul>
    </div>
  );
}
