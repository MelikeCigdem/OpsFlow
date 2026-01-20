"use client";

import { useEffect, useState } from "react";
import { getProjects } from "@/actions/project.actions";
import { getTasks } from "@/actions/task.actions";
import { useUser } from "@/lib/auth"; // Auth hook (Clerk veya NextAuth)
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

export default function DashboardPage({ initialProjects, initialTasks }) {
  const user = useUser(); // role ve email bilgisi
  const [projects, setProjects] = useState(initialProjects || []);
  const [tasks, setTasks] = useState(initialTasks || []);

  useEffect(() => {
    if (user?.role === "ADMIN") {
      // Admin tüm projeleri ve taskları görebilir
      getProjects().then(setProjects);
      getTasks().then(setTasks);
    } else {
      // Staff sadece kendi taskları
      getTasks(user.id).then(setTasks);
    }
  }, [user]);

  // Chart verisi
  const chartData = [
    { name: "Projects", count: projects.length },
    { name: "Tasks", count: tasks.length },
  ];

  return (
    <div>
      <h1>Dashboard</h1>
      <p>Welcome {user?.email}</p>
      <p>Role: {user?.role}</p>

      <div style={{ width: "100%", height: 300 }}>
        <ResponsiveContainer>
          <BarChart data={chartData}>
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="count" fill="#1976d2" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div>
        <h2>Projects</h2>
        <ul>
          {projects.map(p => <li key={p.id}>{p.name}</li>)}
        </ul>
      </div>

      <div>
        <h2>Tasks</h2>
        <ul>
          {tasks.map(t => <li key={t.id}>{t.title}</li>)}
        </ul>
      </div>
    </div>
  );
}

// Server-side fetch
export async function getServerSideProps() {
  const initialProjects = await getProjects();
  const initialTasks = await getTasks(); // tüm taskları al
  return { props: { initialProjects, initialTasks } };
}
