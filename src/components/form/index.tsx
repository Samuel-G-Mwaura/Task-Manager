"use client";

import { useState } from "react";
import { useTaskMutation } from "@/lib/hooks/tasks";
import { PriorityStatus, Task } from "@/types/types";
import { Button } from "../ui/button";

interface TaskFormProps {
  onClose: () => void;
  task?: Partial<Task>
}

export default function TaskForm({ onClose, task }: TaskFormProps) {
    const [title, setTitle] = useState(task?.subject || "");
    const [priority, setPriority] = useState<PriorityStatus>(task?.task_priority || "normal");
    const [info, setInfo] = useState(task?.description || "");
    const [dueDate, setDueDate] = useState(task?.due_date || "");

    
    const {createTask, updateTask} = useTaskMutation();

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        
        const taskData = {
            
            subject: title,
            task_priority: priority,
            description: info,
            due_date: dueDate || undefined
        }


        if ( task?.id) {
            updateTask.mutate(
                {
                    id: task.id, 
                    updates: taskData
                },
                {
                    onSuccess: () => {
                        onClose();
                        setTitle("");
                        setPriority("normal");
                        setInfo("");
                        setDueDate("");
                }}
            )
        } 

        createTask.mutate(taskData, {
        onSuccess: () => {
          onClose();
          setTitle("");
          setPriority("normal");
          setInfo("");
          setDueDate("");
        },
    })
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded-lg shadow-lg max-w-md w-full">
        <h2 className="text-xl font-bold mb-4">Create New Task</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Subject</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              className="w-full px-3 py-2 border rounded-md"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Priority</label>
            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value as PriorityStatus)}
              className="w-full px-3 py-2 border rounded-md"
            >
              <option value="low">Low</option>
              <option value="normal">Normal</option>
              <option value="high">High</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Description</label>
            <textarea
              value={info}
              onChange={(e) => setInfo(e.target.value)}
              required
              className="w-full px-3 py-2 border rounded-md"
              rows={3}
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Due Date (Optional)</label>
            <input
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              className="w-full px-3 py-2 border rounded-md"
            />
          </div>
          <div className="flex justify-end space-x-2">
            <Button
              onClick={onClose}
              className="px-4 py-2 bg-red-600 rounded-md"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={createTask.isPending || updateTask.isPending}
              className="px-4 py-2 bg-green-700 text-white rounded-md disabled:opacity-50"
            >
              {(createTask.isPending || updateTask.isPending)
                ? (task?.id ? "Updating..." : "Creating...")
                : (task?.id ? "Update Task" : "Create Task")}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}