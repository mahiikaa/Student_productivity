"use client";

import { cn } from "@/lib/utils";
import { mockWeekProgress, mockTasks, mockSessions } from "@/lib/mock-data";
import { Clock, CheckCircle2, Target, TrendingUp } from "lucide-react";

export function ProgressOverview() {
  const todayProgress = mockWeekProgress[mockWeekProgress.length - 1];
  const totalFocusThisWeek = mockWeekProgress.reduce(
    (sum, d) => sum + d.totalFocusMinutes,
    0
  );
  const totalTasksDone = mockTasks.filter((t) => t.status === "done").length;
  const totalSessions = mockSessions.filter((s) => s.type === "focus").length;

  const stats = [
    {
      label: "Focus Today",
      value: `${todayProgress.totalFocusMinutes}m`,
      icon: Clock,
      color: "bg-primary/10 text-primary",
    },
    {
      label: "Tasks Done",
      value: `${totalTasksDone}/${mockTasks.length}`,
      icon: CheckCircle2,
      color: "bg-chart-2/10 text-chart-2",
    },
    {
      label: "Sessions",
      value: totalSessions.toString(),
      icon: Target,
      color: "bg-accent/10 text-accent",
    },
    {
      label: "Weekly Total",
      value: `${Math.round(totalFocusThisWeek / 60)}h ${totalFocusThisWeek % 60}m`,
      icon: TrendingUp,
      color: "bg-chart-4/10 text-chart-4",
    },
  ];

  // Weekly bar visual
  const maxMinutes = Math.max(
    ...mockWeekProgress.map((d) => d.totalFocusMinutes),
    1
  );

  return (
    <section aria-label="Progress Overview">
      <div className="mb-4">
        <h2 className="text-xl font-semibold text-foreground">Progress</h2>
        <p className="text-sm text-muted-foreground">
          Your study overview this week
        </p>
      </div>

      {/* Stat cards */}
      <div className="mb-6 grid grid-cols-2 gap-3">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.label}
              className="flex items-center gap-3 rounded-xl border border-border bg-card p-3"
            >
              <div
                className={cn(
                  "flex h-9 w-9 items-center justify-center rounded-lg",
                  stat.color
                )}
              >
                <Icon className="h-4 w-4" />
              </div>
              <div>
                <p className="text-lg font-bold text-foreground leading-tight">
                  {stat.value}
                </p>
                <p className="text-[10px] text-muted-foreground">
                  {stat.label}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Weekly bar chart */}
      <div className="rounded-xl border border-border bg-card p-4">
        <h3 className="mb-3 text-sm font-medium text-foreground">
          This Week
        </h3>
        <div className="flex items-end justify-between gap-2" style={{ height: 120 }}>
          {mockWeekProgress.map((day, i) => {
            const height = (day.totalFocusMinutes / maxMinutes) * 100;
            const dayNames = ["M", "T", "W", "T", "F", "S", "S"];
            const isToday = i === mockWeekProgress.length - 1;
            return (
              <div
                key={day.date}
                className="flex flex-1 flex-col items-center gap-1"
              >
                <span className="text-[10px] font-mono text-muted-foreground">
                  {day.totalFocusMinutes > 0 && `${day.totalFocusMinutes}m`}
                </span>
                <div
                  className={cn(
                    "w-full rounded-t-md transition-all",
                    isToday ? "bg-primary" : "bg-primary/30",
                    day.totalFocusMinutes === 0 && "bg-border"
                  )}
                  style={{
                    height: `${Math.max(height, 4)}%`,
                  }}
                />
                <span
                  className={cn(
                    "text-[10px] font-medium",
                    isToday ? "text-primary" : "text-muted-foreground"
                  )}
                >
                  {dayNames[i]}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Subject breakdown */}
      <div className="mt-4 rounded-xl border border-border bg-card p-4">
        <h3 className="mb-3 text-sm font-medium text-foreground">
          Subject Breakdown
        </h3>
        <div className="flex flex-col gap-2.5">
          {getSubjectBreakdown().map((subject) => (
            <div key={subject.name} className="flex items-center gap-3">
              <span className="w-24 truncate text-xs text-muted-foreground">
                {subject.name}
              </span>
              <div className="flex-1">
                <div className="h-2 rounded-full bg-muted">
                  <div
                    className="h-2 rounded-full bg-primary transition-all"
                    style={{ width: `${subject.percent}%` }}
                  />
                </div>
              </div>
              <span className="text-xs font-mono text-muted-foreground">
                {subject.minutes}m
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function getSubjectBreakdown() {
  const subjects: Record<string, number> = {};
  for (const task of mockTasks) {
    subjects[task.subject] =
      (subjects[task.subject] || 0) + task.completedMinutes;
  }
  const total = Object.values(subjects).reduce((s, v) => s + v, 0) || 1;
  return Object.entries(subjects)
    .map(([name, minutes]) => ({
      name,
      minutes,
      percent: Math.round((minutes / total) * 100),
    }))
    .sort((a, b) => b.minutes - a.minutes);
}
