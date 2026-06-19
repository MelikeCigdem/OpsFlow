// src/app/projects/[id]/page.jsx
import { getProjectById } from "@/actions/project.actions";
import { getTasksByProjectId } from "@/actions/project.actions";
import ProjectDetailClient from "./ProjectDetailClient";

export default async function ProjectDetailPage({ params }) {
  const { id } = await params;
  console.log("Server params.id:", id);

  if (!id) throw new Error("Project ID is required!");

  const project = await getProjectById(id);
  const tasks = await getTasksByProjectId(id);

  return <ProjectDetailClient project={project} tasks={tasks} />;
}