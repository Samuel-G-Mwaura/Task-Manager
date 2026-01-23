import { PaginatedTasks, SendRequest, Task } from "@/types/types"
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

const baseUrl = 'https://task.quatrixglobal.com'
const QUERY_KEY = "tasks"

async function sendRequest({ method, url, data}: SendRequest)  {
    const headers = {'Content-Type': 'application/json', }

    try {
        const res = await fetch(url, {
            method: method,
            headers: headers,
            body: data ? JSON.stringify(data) : undefined
        });

        if (!res.ok) {
            const errorData = await res.json().catch(() => ({}));
            throw new Error(errorData.message || `HTTP error! status: ${res.status}`);
        }

        return res;
    } catch (error) {
        if (error instanceof Error) {
            throw new Error(`Network error: ${error.message}`);
        }
        throw new Error('Unknown network error occurred');
    }
}




export const fetchData = async ( page: number): Promise<PaginatedTasks> => {

    const res = await sendRequest({ method: "GET", url: `${baseUrl}/tasks?page=${page}`})
    if(!res.ok) {
        throw new Error('Failed to fetch tasks')
    }

    return res.json()
};

export const useTasks = (page: number) => {
    return useQuery({
        queryKey: [QUERY_KEY, { page }],
        queryFn: () => fetchData(page),
        refetchOnMount: false,
        refetchOnWindowFocus: false,
    })
}

export function useTaskMutation() {
    const qc = useQueryClient()
    const invalidate = () => qc.invalidateQueries({ queryKey: [QUERY_KEY] });

    const createTask = useMutation({
        mutationFn: async (newTask: Partial<Task>) => {
            const res = await sendRequest({ method: 'POST', url: `${baseUrl}/tasks`, data: newTask })

            if (!res.ok) {
                throw new Error('Failed to create task');
            }

            const data = await res.json();
            return data as Task;
        },
        onSuccess: invalidate
    });

    const updateTask = useMutation({
        mutationFn: async ({ id, updates }: { id: string; updates: Partial<Task> }) => {
            const res = await sendRequest({ method: 'PATCH', url: `${baseUrl}/tasks/${id}`, data: updates });
            if (!res.ok) throw new Error('Failed to update task try again later');
            return res.json();
        },
        onSuccess: invalidate,
    });

    const deleteTask = useMutation({
        mutationFn: async (id: string) => {
            const res = await sendRequest({ method: 'DELETE', url: `${baseUrl}/tasks/${id}` });
            if (!res.ok) throw new Error('Failed to delete task');
            return res.json();
        },
        onSuccess: invalidate,
    });

    const startProgress = useMutation({
        mutationFn: async (id: string) => {
            const res = await sendRequest({ method: 'POST', url: `${baseUrl}/tasks/${id}/start_progress` });
            if (!res.ok) throw new Error('Failed to start task progress');
            return res.json();
        },
        onSuccess: invalidate,
    });

    const stopProgress = useMutation({
        mutationFn: async (id: string) => {
            const res = await sendRequest({ method: 'POST', url: `${baseUrl}/tasks/${id}/stop_progress` });
            if (!res.ok) throw new Error('Failed to stop task progress');
            return res.json();
        },
        onSuccess: invalidate,
    });

    const closeTask = useMutation({
        mutationFn: async (id: string) => {
            const res = await sendRequest({ method: 'POST', url: `${baseUrl}/tasks/${id}/close` });
            if (!res.ok) throw new Error('Failed to close task');
            return res.json();
        },
        onSuccess: invalidate,
    });

    const reopenTask = useMutation({
        mutationFn: async (id: string) => {
            const res = await sendRequest({ method: 'POST', url: `${baseUrl}/tasks/${id}/reopen` });
            if (!res.ok) throw new Error('Failed to reopen task');
            return res.json();
        },
        onSuccess: invalidate,
    });

    return { createTask, updateTask, deleteTask, startProgress, stopProgress, closeTask, reopenTask };
}