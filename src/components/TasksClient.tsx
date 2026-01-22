"use client";

import { useTasks } from "@/lib/hooks/tasks";
import TaskItem from "./TaskItem";
import { ListTodoIcon } from "lucide-react";
import { Pagination } from "./pagination/Pagination";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Task } from "@/types/types";
import TaskForm from "./form";

export default function TasksClient({ page }: { page: number }) {
  const { data, isLoading, error } = useTasks(page);
  const router = useRouter()
  const [openForm, setOpenForm] = useState(false) 
  const [editing, setEditing] = useState<Partial<Task> | undefined>()

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;

  const tasks = data?.data ?? []
  const perPage = 10

  const handlePageChange = (newPage: number) => {
    router.push(`/?page=${newPage}`)
  }


  const handleEdit = (task: Task) => {
    setEditing(task)
    setOpenForm(true)
  }

  const handleCloseForm = () => {
    setEditing(undefined)
    setOpenForm(false)
  }

  if (tasks.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-100 text-gray-500 text-lg">
        <ListTodoIcon className="w-12 h-12 mb-2"/>
        <p>No tasks found</p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {tasks.map((task) => (
        <TaskItem key={task.id} task={task} onEdit={handleEdit} />
          ))}
          {openForm && (
            <TaskForm onClose={handleCloseForm} task={editing} />
          )}
      </div>

     <div className="">
       <Pagination 
          page={data?.page ?? page} 
          per_page={data?.per_page ?? perPage} 
          total={data?.total ?? 0}
          onPageChange={handlePageChange}
      />
     </div>
    </div>
  );
}