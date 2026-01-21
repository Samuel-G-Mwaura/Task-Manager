import { getQueryClient, dehydrate } from "@/providers/get-query-client";
import { fetchData } from "@/lib/hooks/tasks";
import { HydrationBoundary } from "@tanstack/react-query";
import TasksClient from "@/components/TasksClient";
import Header from "@/components/Header";

export default async function TasksServer({ page }: { page: number }) {
  const queryClient = getQueryClient();

  await queryClient.prefetchQuery({
    queryKey: ["tasks", { page }],
    queryFn: () => fetchData(page),
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <Header/>
      <TasksClient page={page} />
    </HydrationBoundary>
  );
}