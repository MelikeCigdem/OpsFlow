import { getProjectsServer } from "@/actions/project.actions";
import ProjectsPageClient from "./ProjectsPageClient";

export default async function ProjectsPage() {
  const projects = await getProjectsServer();
  return <ProjectsPageClient initialProjects={projects} />;
}
