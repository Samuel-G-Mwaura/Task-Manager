import TasksServer from "./tasks-server";

export default async function Page({ searchParams}: { searchParams: Promise<{ page?: string}>}) {
  const param =  await searchParams
  const page = parseInt(param.page || '1', 10)
  return <TasksServer page={page} />;
}
