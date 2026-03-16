"use client";

import { useState, useEffect } from "react";
import { Todo, TodoFormData } from "@/interfaces/todo";
import { TodoForm } from "@/components/todo-form";
import { TodoList } from "@/components/todo-list";
import { TodoStats } from "@/components/todo-stats";
import { TodoFilter, FilterType } from "@/components/todo-filter";
import { Button } from "@/components/ui/button";
import { CheckSquare, Moon, Sun, Trash2 } from "lucide-react";

const generateId = () => Math.random().toString(36).substring(2, 9);

const initialTodos: Todo[] = [
  {
    id: generateId(),
    title: "React projesi oluştur",
    description: "Modern JavaScript kütüphanesi kullanarak TODO uygulaması geliştir",
    completed: true,
    priority: "high",
    createdAt: new Date(Date.now() - 86400000 * 2),
    updatedAt: new Date(Date.now() - 86400000 * 2),
  },
  {
    id: generateId(),
    title: "Tailwind CSS entegrasyonu",
    description: "Stil kütüphanesi olarak Tailwind CSS kullan",
    completed: true,
    priority: "medium",
    createdAt: new Date(Date.now() - 86400000),
    updatedAt: new Date(Date.now() - 86400000),
  },
  {
    id: generateId(),
    title: "CRUD işlemleri ekle",
    description: "Ekle, Listele, Güncelle ve Sil işlemlerini gerçekleştir",
    completed: false,
    priority: "high",
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: generateId(),
    title: "GitHub'a yükle",
    description: "Projeyi public repo olarak GitHub'a yükle",
    completed: false,
    priority: "medium",
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: generateId(),
    title: "Netlify ile yayına al",
    description: "Projeyi canlı ortama deploy et",
    completed: false,
    priority: "low",
    createdAt: new Date(),
    updatedAt: new Date(),
  },
];

export  default function HomePage() {
  const [todos, setTodos] = useState<Todo[]>(initialTodos);
  const [filter, setFilter] = useState<FilterType>("all");
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark" || (!savedTheme && window.matchMedia("(prefers-color-scheme: dark)").matches)) {
      setIsDark(true);
      document.documentElement.classList.add("dark");
    }
  }, []);

  const toggleTheme = () => {
    setIsDark(!isDark);
    if (isDark) {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    } else {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    }
  };

  // CREATE - Yeni görev ekleme
  const handleAdd = (data: TodoFormData) => {
    const newTodo: Todo = {
      id: generateId(),
      ...data,
      completed: false,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    setTodos((prev) => [newTodo, ...prev]);
  };

  // UPDATE - Görev güncelleme
  const handleUpdate = (id: string, updates: Partial<Todo>) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, ...updates, updatedAt: new Date() } : todo
      )
    );
  };

  // DELETE - Görev silme
  const handleDelete = (id: string) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  };

  // Toggle complete
  const handleToggleComplete = (id: string) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id
          ? { ...todo, completed: !todo.completed, updatedAt: new Date() }
          : todo
      )
    );
  };

  // Tamamlananları temizle
  const clearCompleted = () => {
    setTodos((prev) => prev.filter((todo) => !todo.completed));
  };

  const completedCount = todos.filter((t) => t.completed).length;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-10 bg-background/80 backdrop-blur-sm border-b">
        <div className="max-w-2xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-primary">
              <CheckSquare className="h-5 w-5 text-primary-foreground" />
            </div>
            <h1 className="text-xl font-bold text-foreground">Görev Yöneticisi</h1>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleTheme}
            className="rounded-full"
          >
            {isDark ? (
              <Sun className="h-5 w-5" />
            ) : (
              <Moon className="h-5 w-5" />
            )}
            <span className="sr-only">Tema değiştir</span>
          </Button>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-2xl mx-auto px-4 py-6 space-y-6">
        {/* Stats */}
        <TodoStats todos={todos} />

        {/* Add Form */}
        <TodoForm onAdd={handleAdd} />

        {/* Filter & Actions */}
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <TodoFilter filter={filter} onFilterChange={setFilter} />
          {completedCount > 0 && (
            <Button
              variant="outline"
              size="sm"
              onClick={clearCompleted}
              className="text-destructive hover:text-destructive gap-1"
            >
              <Trash2 className="h-4 w-4" />
              Tamamlananları Temizle ({completedCount})
            </Button>
          )}
        </div>

        {/* Todo List - READ/LIST */}
        <TodoList
          todos={todos}
          onUpdate={handleUpdate}
          onDelete={handleDelete}
          onToggleComplete={handleToggleComplete}
          filter={filter}
        />
      </main>

      {/* Footer */}
      <footer className="border-t mt-12">
        <div className="max-w-2xl mx-auto px-4 py-6 text-center text-sm text-muted-foreground">
          <p>React + Tailwind CSS ile oluşturuldu</p>
          <p className="mt-1">Web Geliştirme - JavaScript Proje Ödevi</p>
        </div>
      </footer>
    </div>
  );
}
