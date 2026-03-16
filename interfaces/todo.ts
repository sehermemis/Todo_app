export interface Todo {
  id: string;
  title: string;
  description?: string;
  completed: boolean;
  priority: "low" | "medium" | "high";
  createdAt: Date;
  updatedAt: Date;
}

export type TodoPriority = Todo["priority"];

export interface TodoFormData {
  title: string;
  description?: string;
  priority: TodoPriority;
}
