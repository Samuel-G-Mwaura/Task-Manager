"use client";

import { useState } from "react";
import { useCreateTask } from "@/lib/hooks/tasks";
import { PriorityStatus } from "@/types/types";
import { Button } from "./ui/button";

interface CreateTaskFormProps {
  onClose: () => void;
}

export default function CreateTaskForm({ onClose }: CreateTaskFormProps) {
  const [subject, setSubject] = useState("");
  const [priority, setPriority] = useState<PriorityStatus>("normal");
  const [description, setDescription] = useState("");
  const [dueDate, setDueDate] = useState("");

  const createTaskMutation = useCreateTask();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    createTaskMutation.mutate(
      {
        subject,
        task_priority: priority,
        description,
        due_date: dueDate || undefined,
      },
      {
        onSuccess: () => {
          onClose();
          setSubject("");
          setPriority("normal");
          setDescription("");
          setDueDate("");
        },
      }
    );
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
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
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
              value={description}
              onChange={(e) => setDescription(e.target.value)}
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
              disabled={createTaskMutation.isPending}
              className="px-4 py-2 bg-green-700 text-white rounded-md disabled:opacity-50"
            >
              {createTaskMutation.isPending ? "Creating..." : "Create Task"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}