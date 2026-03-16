"use client";

import { Todo } from "@/interfaces/todo";
import { CheckCircle2, Circle, ListTodo } from "lucide-react";

interface TodoStatsProps {
  todos: Todo[];
}

export function TodoStats({ todos }: TodoStatsProps) {
  const total = todos.length;
  const completed = todos.filter((t) => t.completed).length;
  const active = total - completed;
  const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;

  return (
    <div className="grid grid-cols-3 gap-4">
      <div className="flex items-center gap-3 p-4 rounded-lg bg-card border">
        <div className="p-2 rounded-full bg-primary/10">
          <ListTodo className="h-5 w-5 text-primary" />
        </div>
        <div>
          <p className="text-2xl font-bold text-foreground">{total}</p>
          <p className="text-xs text-muted-foreground">Toplam Görev</p>
        </div>
      </div>
      <div className="flex items-center gap-3 p-4 rounded-lg bg-card border">
        <div className="p-2 rounded-full bg-muted">
          <Circle className="h-5 w-5 text-muted-foreground" />
        </div>
        <div>
          <p className="text-2xl font-bold text-foreground">{active}</p>
          <p className="text-xs text-muted-foreground">Aktif</p>
        </div>
      </div>
      <div className="flex items-center gap-3 p-4 rounded-lg bg-card border">
        <div className="p-2 rounded-full bg-success/10">
          <CheckCircle2 className="h-5 w-5 text-success" />
        </div>
        <div>
          <p className="text-2xl font-bold text-foreground">{completed}</p>
          <p className="text-xs text-muted-foreground">Tamamlandı</p>
        </div>
      </div>
    </div>
  );
}
