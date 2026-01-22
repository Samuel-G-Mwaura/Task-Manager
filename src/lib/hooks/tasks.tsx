import { PaginatedTasks, Task } from "@/types/types"
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

const baseUrl = 'https://task.quatrixglobal.com'


export const fetchData = async ( page: number): Promise<PaginatedTasks> => {

    const res = await fetch(`${baseUrl}/tasks?page=${page}`);

    if(!res.ok) {
        throw new Error('Failed to fetch tasks')
    }

    return res.json()
};

export const useTasks = (page: number) => {
    return useQuery({
        queryKey: ["tasks", { page }],
        queryFn: () => fetchData(page),
        refetchOnMount: false,
        refetchOnWindowFocus: false,
    })
}

export const useCreateTask = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (newTask: Partial<Task>) => {
            const res = await fetch(`${baseUrl}/tasks`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(newTask),
            });

            if (!res.ok) {
                throw new Error('Failed to create task');
            }

            return res.json() as Promise<Task>;
        },
        onSuccess: () => {
            // Invalidate and refetch tasks queries
            queryClient.invalidateQueries({ queryKey: ['tasks'] });
        },
    });
};

export function useTaskMutation() {
    
}