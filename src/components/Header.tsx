"use client";

import { useState } from "react";
import TaskForm from "@/components/form";
import { Button } from "./ui/button";
import { LayoutListIcon } from "lucide-react";

/*
1. navigation to filter between different status
*/

export default function Header() {
  const [showCreateForm, setShowCreateForm] = useState(false);

  return (
    <>
      <header className="bg-blue-300/40 shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <h1 className="text-2xl font-bold text-gray-900">Task Manager</h1>
            <nav className="flex space-x-4 items-center">
              <span>Open</span>
              <span>In-Progress</span>
              <span>Closed</span>
              <Button
                onClick={() => setShowCreateForm(true)}
                className="px-4 py-2 bg-amber-600 text-white rounded-md hover:bg-amber-500"
              >
                <LayoutListIcon />Create
              </Button>
            </nav>
          </div>
        </div>
      </header>
      {showCreateForm && <TaskForm onClose={() => setShowCreateForm(false)} />}
    </>
  );
}