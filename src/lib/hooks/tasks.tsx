import { PaginatedTasks } from "@/types/types"
import { useMutation, useQuery } from "@tanstack/react-query";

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
        queryFn: () => fetchData(page)
    })
}

