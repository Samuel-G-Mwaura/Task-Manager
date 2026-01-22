export type StatusId = "open" | "in_progress" | "closed"
export type PriorityStatus = "high" | "normal" | "low"

export interface Task {
   id:  string
   object: "task"
   task_priority: PriorityStatus
   status_id: StatusId
   subject: string
   description: string
   due_date?: string | null
   created_at: string
   updated_at: string
} 
export interface PaginatedTasks {
  data: Task[]
  page: number
  per_page: number
  total: number
}


export interface SendRequest {
  method: string
  url: string
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  data?: any

}