import { Task, StatusId } from "@/types/types";
import {
  Card,
  CardAction,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { StatusBadge } from "./status/GetOptions";
import { StatusActions } from "./status/StatusActions";
import { Calendar, Edit2, Trash2 } from "lucide-react";
import { Button } from "./ui/button";
import { useTaskMutation } from "@/lib/hooks/tasks";
import { toast } from "sonner";
import { useState } from "react";
import { Confirmation } from "./confirmation/Dialog";

export default function TaskItem({ task, onEdit }: { task: Task; onEdit: (task: Task) => void }) {
    const [currentStatus, setCurrentStatus] = useState<StatusId>(task.status_id);
    const { status_id, task_priority, description, due_date, subject, id } = task
    const { deleteTask } =  useTaskMutation()
    const [confirmDialog, setConfirmDialog] = useState(false)

    const handleDelete = (id: string) => {
        deleteTask.mutate(
            id,
            {
                onSuccess: () => {
                    toast.success("You have deleted task successfully")
                    setConfirmDialog(false)
                }
            }
        )
    }

    console.log(``)
    return (
        <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
                <CardTitle>{subject}</CardTitle>
                <CardAction>
                <div className="flex gap-2">
                    <Button
                    onClick={() => onEdit(task)}
                    size="icon"
                    variant="ghost"
                    className="h-8 w-8"
                    >
                    <Edit2 className="w-4 h-4" />
                    </Button>
                    <Button
                    onClick={() => setConfirmDialog(true)}
                    size="icon"
                    variant="ghost"
                    className="h-8 w-8 text-destructive hover:text-destructive"
                    >
                    <Trash2 className="w-4 h-4" />
                    </Button>
                    {confirmDialog &&
                      <Confirmation
                        open={confirmDialog}
                        onOpenChange={setConfirmDialog}
                        onConfirm={() => handleDelete(task.id)}
                      />
                    }
                </div>
                </CardAction>
                
            </CardHeader>
            <StatusBadge priority={task_priority} status={status_id}  />
            <CardContent>
                <p className="text-[#717182] text-sm">{description}</p>
                {due_date && (
                <div className="flex items-center gap-2 text-sm text-[#717182] mt-3">
                    <Calendar className="w-4 h-4" />
                    <span>Due: {new Date(due_date).toLocaleDateString()}</span>
                </div>
                )}
            </CardContent>

            <CardFooter className="border-t">
                <StatusActions
                    taskId={id}
                    taskSubject={subject}
                    currentStatus={currentStatus}
                    onStatusChange={setCurrentStatus}
                />
            </CardFooter>
            </Card>
  );
}