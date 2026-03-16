"use client";

import { useState } from "react";
import { TodoFormData, TodoPriority } from "@/interfaces/todo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Plus } from "lucide-react";

interface TodoFormProps {
  onAdd: (data: TodoFormData) => void;
}

export function TodoForm({ onAdd }: TodoFormProps) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState<TodoPriority>("medium");
  const [isExpanded, setIsExpanded] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (title.trim()) {
      onAdd({
        title: title.trim(),
        description: description.trim() || undefined,
        priority,
      });
      setTitle("");
      setDescription("");
      setPriority("medium");
      setIsExpanded(false);
    }
  };

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-lg">Yeni Görev Ekle</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-3">
          <Input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Görev başlığı girin..."
            onFocus={() => setIsExpanded(true)}
            className="text-base"
          />
          {isExpanded && (
            <>
              <Textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Açıklama (opsiyonel)"
                rows={2}
              />
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <div className="flex items-center gap-2">
                  <span className="text-sm text-muted-foreground">Öncelik:</span>
                  <Select
                    value={priority}
                    onValueChange={(v) => setPriority(v as TodoPriority)}
                  >
                    <SelectTrigger className="w-28">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="low">Düşük</SelectItem>
                      <SelectItem value="medium">Orta</SelectItem>
                      <SelectItem value="high">Yüksek</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => {
                      setIsExpanded(false);
                      setTitle("");
                      setDescription("");
                    }}
                  >
                    İptal
                  </Button>
                  <Button type="submit" disabled={!title.trim()} className="gap-1">
                    <Plus className="h-4 w-4" />
                    Ekle
                  </Button>
                </div>
              </div>
            </>
          )}
          {!isExpanded && (
            <Button type="submit" disabled={!title.trim()} className="w-full gap-1">
              <Plus className="h-4 w-4" />
              Görev Ekle
            </Button>
          )}
        </form>
      </CardContent>
    </Card>
  );
}
