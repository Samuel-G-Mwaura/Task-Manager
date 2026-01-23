"use client";

import { Button } from "@/components/ui/button";
import { useTaskMutation } from "@/lib/hooks/tasks";
import { StatusId } from "@/types/types";
import { PlayIcon, RotateCcwIcon, SquareIcon } from "lucide-react";
import { toast } from "sonner";

interface StatusActionsProps {
    taskId: string
    taskSubject: string
    currentStatus: StatusId
    onStatusChange: (newStatus: StatusId) => void
}

export function StatusActions({ taskId, currentStatus, onStatusChange, taskSubject }: StatusActionsProps) {
    const { startProgress, stopProgress, closeTask, reopenTask } = useTaskMutation();

    const handleStartProgress = () => {
        startProgress.mutate(taskId, {
            onSuccess: () => {
                toast.success(`Task ${taskSubject} progress started`);
                onStatusChange("in_progress");
            },
            onError: (error) => {
                toast.error(`Failed to start progress: ${error.message}`);
            }
        });
    };

    const handleStopProgress = () => {
        stopProgress.mutate(taskId, {
            onSuccess: () => {
                toast.success(`Task ${taskSubject} progress stopped`);
                onStatusChange("open");
            },
            onError: (error) => {
                toast.error(`Failed to stop progress: ${error.message}`);
            }
        });
    };

    const handleCloseTask = () => {
        closeTask.mutate(taskId, {
            onSuccess: () => {
                toast.success(`Task ${taskSubject} closed`);
                onStatusChange("closed");
            },
            onError: (error) => {
                toast.error(`Failed to close task: ${error.message}`);
            }
        });
    };

    const handleReopenTask = () => {
        reopenTask.mutate(taskId, {
            onSuccess: () => {
                toast.success(`Task ${taskSubject} reopened`);
                onStatusChange("open");
            },
            onError: (error) => {
                toast.error(`Failed to reopen task: ${error.message}`);
            }
        });
    };

    const renderActions = () => {
        switch (currentStatus) {
            case "open":
                return (
                    <Button
                        onClick={handleStartProgress}
                        size="sm"
                        className="bg-green-600/80 text-slate-50 cursor-pointer hover:bg-green-700"
                        disabled={startProgress.isPending}
                    >
                        <PlayIcon />{startProgress.isPending ? "Starting..." : "Start Progress"}
                    </Button>
                );
            case "in_progress":
                return (
                    <Button
                        onClick={handleStopProgress}
                        size="sm"
                        className="bg-red-600/90 text-slate-50 hover:bg-red-700"
                        disabled={stopProgress.isPending}
                    >
                        <SquareIcon/>{stopProgress.isPending ? "Stopping..." : "Stop Progress"}
                    </Button>    
                );
            case "closed":
                return (
                    <Button
                        onClick={handleReopenTask}
                        size="sm"
                        className="bg-blue-400 text-slate-50 hover:bg-blue-500"
                        disabled={reopenTask.isPending}
                    >
                        <RotateCcwIcon/>{reopenTask.isPending ? "Reopening..." : "Reopen"}
                    </Button>
                );
            default:
                return null;
        }
    };

    return (
        <div className="flex items-center gap-2">
            {renderActions()}
            <Button
                onClick={handleCloseTask}
                size="sm"
                className={currentStatus === "closed" ? "invisible" : "bg-gray-600 text-slate-50 cursor-pointer"}
                disabled={closeTask.isPending}
            >
                {closeTask.isPending ? "Closing..." : "Close"}
            </Button>
        </div>
    );
}
