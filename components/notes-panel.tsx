"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { mockNotes, mockTasks } from "@/lib/mock-data";
import type { StudyNote } from "@/lib/types";
import { Plus, StickyNote } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

export function NotesPanel() {
  const [notes, setNotes] = useState<StudyNote[]>(mockNotes);
  const [isAdding, setIsAdding] = useState(false);
  const [newContent, setNewContent] = useState("");
  const [selectedTaskId, setSelectedTaskId] = useState<string>(
    mockTasks[0]?.id || ""
  );

  function addNote() {
    if (!newContent.trim()) return;
    const note: StudyNote = {
      id: `n${Date.now()}`,
      taskId: selectedTaskId,
      content: newContent.trim(),
      createdAt: new Date().toISOString(),
    };
    setNotes([note, ...notes]);
    setNewContent("");
    setIsAdding(false);
  }

  function getTaskTitle(taskId: string): string {
    return mockTasks.find((t) => t.id === taskId)?.title || "General";
  }

  return (
    <section aria-label="Study Notes">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold text-foreground">Notes</h2>
          <p className="text-sm text-muted-foreground">
            Quick notes linked to your tasks
          </p>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={() => setIsAdding(!isAdding)}
          className="gap-1.5"
        >
          <Plus className="h-3.5 w-3.5" />
          Add Note
        </Button>
      </div>

      {isAdding && (
        <div className="mb-4 rounded-xl border border-border bg-card p-3">
          <div className="mb-2">
            <label
              htmlFor="note-task-select"
              className="mb-1 block text-xs font-medium text-muted-foreground"
            >
              Linked Task
            </label>
            <select
              id="note-task-select"
              value={selectedTaskId}
              onChange={(e) => setSelectedTaskId(e.target.value)}
              className="w-full rounded-lg border border-input bg-background px-3 py-1.5 text-xs text-foreground"
            >
              {mockTasks.map((task) => (
                <option key={task.id} value={task.id}>
                  {task.title}
                </option>
              ))}
            </select>
          </div>
          <Textarea
            value={newContent}
            onChange={(e) => setNewContent(e.target.value)}
            placeholder="Write your note here..."
            rows={3}
            className="mb-2 text-sm"
          />
          <div className="flex gap-2">
            <Button size="sm" onClick={addNote}>
              Save
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setIsAdding(false);
                setNewContent("");
              }}
            >
              Cancel
            </Button>
          </div>
        </div>
      )}

      <div className="flex flex-col gap-2">
        {notes.map((note) => (
          <div
            key={note.id}
            className="rounded-xl border border-border bg-card p-3 transition-all hover:shadow-sm"
          >
            <div className="mb-1.5 flex items-center gap-2">
              <StickyNote className="h-3.5 w-3.5 text-accent" />
              <span className="text-xs font-medium text-foreground">
                {getTaskTitle(note.taskId)}
              </span>
              <span className="ml-auto text-[10px] text-muted-foreground">
                {formatTimeAgo(note.createdAt)}
              </span>
            </div>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {note.content}
            </p>
          </div>
        ))}

        {notes.length === 0 && (
          <div className="flex flex-col items-center gap-2 py-8 text-center">
            <StickyNote className="h-8 w-8 text-muted-foreground/50" />
            <p className="text-sm text-muted-foreground">
              No notes yet. Add your first study note above.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}

function formatTimeAgo(dateStr: string): string {
  const diff = Date.now() - new Date(dateStr).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
}
