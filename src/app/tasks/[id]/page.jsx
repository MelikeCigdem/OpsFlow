import { getTaskById } from "@/actions/task.actions";
import TaskDetailClient from "./TaskDetailClient";

export default async function TaskDetailPage({ params }) {
  const { id } = await params;
  if (!id) throw new Error("Task ID is required!");

  const task = await getTaskById(id);

  return <TaskDetailClient task={task} />;
}