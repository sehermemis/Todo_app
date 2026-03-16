"use client";

import { Todo } from "@/interfaces/todo";
import { TodoItem } from "./todo-item";
import { cn } from "@/lib/utils";

interface TodoListProps {
  todos: Todo[];
  onUpdate: (id: string, updates: Partial<Todo>) => void;
  onDelete: (id: string) => void;
  onToggleComplete: (id: string) => void;
  filter: "all" | "active" | "completed";
}

export function TodoList({
  todos,
  onUpdate,
  onDelete,
  onToggleComplete,
  filter,
}: TodoListProps) {
  const filteredTodos = todos.filter((todo) => {
    if (filter === "active") return !todo.completed;
    if (filter === "completed") return todo.completed;
    return true;
  });

  if (filteredTodos.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-muted-foreground">
          {filter === "all" && "Henüz görev eklenmemiş. Yeni bir görev ekleyerek başlayın!"}
          {filter === "active" && "Aktif görev bulunmuyor."}
          {filter === "completed" && "Tamamlanmış görev bulunmuyor."}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {filteredTodos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onUpdate={onUpdate}
          onDelete={onDelete}
          onToggleComplete={onToggleComplete}
        />
      ))}
    </div>
  );
}
