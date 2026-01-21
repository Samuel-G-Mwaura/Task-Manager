import type { PaginatedTasks } from "./types/types"
import { useQuery } from '@tanstack/react-query'

export default async function Page() {
  const baseUrl = 'https://task.quatrixglobal.com';

  let tasks: PaginatedTasks[] | null = null;

  const {} 

  return (
    <div>
      {error ? (
        <p>Error: {error}</p>
      ) : tasks ? (
        <div>
          <h1>Tasks (Page {tasks.length})</h1>
          
          {tasks.map((task) => (
              
            ))}
        </div>
      ) : (
        <p>Loading...</p>
      )}
    </div>
  );
}
