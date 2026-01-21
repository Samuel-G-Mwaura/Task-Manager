"use client";

import { useTasks } from "@/lib/hooks/tasks";

export default function TasksClient({ page }: { page: number }) {
  const { data, isLoading, error } = useTasks(page);

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;

  return (
    <ul>
      {data?.data.map((task) => (
        <li key={task.id}>
          <h3>{task.subject}</h3>
          <p>{task.description}</p>
          <p>Status: {task.status_id}</p>
          <p>Priority: {task.task_priority}</p>
        </li>
      ))}
    </ul>
  );
}