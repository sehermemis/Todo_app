"use client";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export type FilterType = "all" | "active" | "completed";

interface TodoFilterProps {
  filter: FilterType;
  onFilterChange: (filter: FilterType) => void;
}

const filterOptions: { value: FilterType; label: string }[] = [
  { value: "all", label: "Tümü" },
  { value: "active", label: "Aktif" },
  { value: "completed", label: "Tamamlanan" },
];

export function TodoFilter({ filter, onFilterChange }: TodoFilterProps) {
  return (
    <div className="flex gap-1 p-1 bg-muted rounded-lg">
      {filterOptions.map((option) => (
        <Button
          key={option.value}
          variant={filter === option.value ? "default" : "ghost"}
          size="sm"
          onClick={() => onFilterChange(option.value)}
          className={cn(
            "flex-1 text-sm",
            filter !== option.value && "hover:bg-background"
          )}
        >
          {option.label}
        </Button>
      ))}
    </div>
  );
}
