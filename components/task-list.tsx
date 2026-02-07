"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import type { Task, Priority } from "@/lib/types";
import { mockTasks, subjectColors } from "@/lib/mock-data";
import {
  CheckCircle2,
  Circle,
  AlertTriangle,
  ArrowUp,
  ArrowRight,
  ArrowDown,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

const priorityConfig: Record<
  Priority,
  { icon: typeof ArrowUp; label: string; class: string }
> = {
  urgent: {
    icon: AlertTriangle,
    label: "Urgent",
    class: "text-destructive",
  },
  high: { icon: ArrowUp, label: "High", class: "text-chart-5" },
  medium: { icon: ArrowRight, label: "Medium", class: "text-chart-4" },
  low: { icon: ArrowDown, label: "Low", class: "text-chart-2" },
};

function DifficultyDots({ level }: { level: number }) {
  return (
    <div className="flex items-center gap-0.5" aria-label={`Difficulty ${level} of 5`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <span
          key={`dot-${i}`}
          className={cn(
            "h-1.5 w-1.5 rounded-full",
            i < level ? "bg-foreground/50" : "bg-border"
          )}
        />
      ))}
    </div>
  );
}

export function TaskList() {
  const [tasks, setTasks] = useState<Task[]>(mockTasks);
  const [expandedTask, setExpandedTask] = useState<string | null>(null);
  const [filter, setFilter] = useState<"all" | "todo" | "in-progress" | "done">(
    "all"
  );

  const filteredTasks =
    filter === "all" ? tasks : tasks.filter((t) => t.status === filter);

  const sortedTasks = [...filteredTasks].sort((a, b) => {
    const priorityOrder = { urgent: 0, high: 1, medium: 2, low: 3 };
    return priorityOrder[a.priority] - priorityOrder[b.priority];
  });

  function toggleStatus(taskId: string) {
    setTasks((prev) =>
      prev.map((t) => {
        if (t.id !== taskId) return t;
        const next =
          t.status === "todo"
            ? "in-progress"
            : t.status === "in-progress"
              ? "done"
              : "todo";
        return {
          ...t,
          status: next,
          completedMinutes:
            next === "done" ? t.estimatedMinutes : t.completedMinutes,
        };
      })
    );
  }

  return (
    <section aria-label="Task List">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold text-foreground">Tasks</h2>
          <p className="text-sm text-muted-foreground">
            {tasks.filter((t) => t.status === "done").length} of {tasks.length}{" "}
            completed
          </p>
        </div>
      </div>

      <div className="mb-4 flex gap-2">
        {(["all", "todo", "in-progress", "done"] as const).map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setFilter(f)}
            className={cn(
              "rounded-full px-3 py-1 text-xs font-medium transition-colors",
              filter === f
                ? "bg-primary text-primary-foreground"
                : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
            )}
          >
            {f === "all"
              ? "All"
              : f === "in-progress"
                ? "In Progress"
                : f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>

      <div className="flex flex-col gap-2">
        {sortedTasks.map((task) => {
          const PriorityIcon = priorityConfig[task.priority].icon;
          const isExpanded = expandedTask === task.id;
          const progressPercent =
            task.estimatedMinutes > 0
              ? Math.round(
                  (task.completedMinutes / task.estimatedMinutes) * 100
                )
              : 0;

          return (
            <div
              key={task.id}
              className="rounded-xl border border-border bg-card p-3 transition-all hover:shadow-sm"
            >
              <div className="flex items-start gap-3">
                <button
                  type="button"
                  onClick={() => toggleStatus(task.id)}
                  className="mt-0.5 shrink-0"
                  aria-label={`Mark ${task.title} as ${task.status === "done" ? "todo" : task.status === "todo" ? "in progress" : "done"}`}
                >
                  {task.status === "done" ? (
                    <CheckCircle2 className="h-5 w-5 text-primary" />
                  ) : (
                    <Circle
                      className={cn(
                        "h-5 w-5",
                        task.status === "in-progress"
                          ? "text-accent"
                          : "text-border"
                      )}
                    />
                  )}
                </button>

                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h3
                      className={cn(
                        "text-sm font-medium",
                        task.status === "done"
                          ? "text-muted-foreground line-through"
                          : "text-foreground"
                      )}
                    >
                      {task.title}
                    </h3>
                    <PriorityIcon
                      className={cn(
                        "h-3.5 w-3.5",
                        priorityConfig[task.priority].class
                      )}
                    />
                  </div>

                  <div className="mt-1 flex flex-wrap items-center gap-2">
                    <Badge
                      variant="secondary"
                      className={cn(
                        "text-[10px] font-medium",
                        subjectColors[task.subject] || ""
                      )}
                    >
                      {task.subject}
                    </Badge>
                    <DifficultyDots level={task.difficulty} />
                    <span className="text-[10px] text-muted-foreground">
                      Due{" "}
                      {new Date(task.deadline).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                      })}
                    </span>
                  </div>

                  {task.status !== "done" && (
                    <div className="mt-2 flex items-center gap-2">
                      <Progress value={progressPercent} className="h-1.5" />
                      <span className="text-[10px] text-muted-foreground">
                        {task.completedMinutes}/{task.estimatedMinutes}m
                      </span>
                    </div>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() =>
                    setExpandedTask(isExpanded ? null : task.id)
                  }
                  className="shrink-0 text-muted-foreground hover:text-foreground"
                  aria-label={isExpanded ? "Collapse notes" : "Expand notes"}
                >
                  {isExpanded ? (
                    <ChevronUp className="h-4 w-4" />
                  ) : (
                    <ChevronDown className="h-4 w-4" />
                  )}
                </button>
              </div>

              {isExpanded && task.notes && (
                <div className="mt-3 rounded-lg bg-muted/50 p-3">
                  <p className="text-xs leading-relaxed text-muted-foreground">
                    {task.notes}
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
