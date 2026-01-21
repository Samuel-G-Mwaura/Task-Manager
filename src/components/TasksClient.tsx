"use client";

import { useTasks } from "@/lib/hooks/tasks";
import TaskItem from "./TaskItem";

export default function TasksClient({ page }: { page: number }) {
  const { data, isLoading, error } = useTasks(page);

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;

  const tasks = data?.data ?? []

  if (tasks.length === 0) {
    return (
      <div className="flex items-center justify-center min-h-100">
        <p className="text-gray-500 text-lg">No tasks found</p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {tasks.map(t => <TaskItem key={t.id} task={t} />)}
      </div>
    </div>
  );
}