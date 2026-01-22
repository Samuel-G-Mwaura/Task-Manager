import { PaginatedTasks, SendRequest, Task } from "@/types/types"
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

const baseUrl = 'https://task.quatrixglobal.com'
const QUERY_KEY = "tasks"

export async function sendRequest({ method, url, data}: SendRequest)  {
    const headers = {'Content-Type': 'application/json', }

    const res = await fetch(url, {
        method: method,
        headers: headers,
        body: data ? JSON.stringify(data) : undefined
        },
    )

    return res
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

    return { createTask, updateTask, deleteTask };
}