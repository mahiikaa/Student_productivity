"use client";

import { cn } from "@/lib/utils";
import { mockWeekProgress } from "@/lib/mock-data";
import { Flame } from "lucide-react";

export function StreakTracker() {
  const progress = mockWeekProgress;
  const currentStreak = calculateStreak(progress);
  const bestStreak = 7; // mock

  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const today = new Date().getDay();

  return (
    <section aria-label="Streak Tracker">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold text-foreground">Streaks</h2>
          <p className="text-sm text-muted-foreground">
            Stay consistent, build momentum
          </p>
        </div>
        <div className="flex items-center gap-1.5 rounded-full bg-accent/15 px-3 py-1.5">
          <Flame className="h-4 w-4 text-accent" />
          <span className="text-sm font-bold text-accent">
            {currentStreak}
          </span>
        </div>
      </div>

      {/* Week view */}
      <div className="mb-6 grid grid-cols-7 gap-2">
        {progress.map((day, i) => {
          const dayIndex = new Date(day.date).getDay();
          const isToday = dayIndex === today;

          return (
            <div
              key={day.date}
              className={cn(
                "flex flex-col items-center gap-1.5 rounded-xl p-2 transition-colors",
                isToday && "bg-primary/5 ring-1 ring-primary/20"
              )}
            >
              <span
                className={cn(
                  "text-[10px] font-medium",
                  isToday ? "text-primary" : "text-muted-foreground"
                )}
              >
                {days[i]}
              </span>
              <div
                className={cn(
                  "flex h-8 w-8 items-center justify-center rounded-full",
                  day.streak
                    ? "bg-primary/15"
                    : "bg-muted"
                )}
              >
                {day.streak ? (
                  <Flame
                    className={cn(
                      "h-4 w-4",
                      day.totalFocusMinutes >= 120
                        ? "text-accent"
                        : "text-primary"
                    )}
                  />
                ) : (
                  <span className="h-1.5 w-1.5 rounded-full bg-border" />
                )}
              </div>
              <span className="text-[10px] font-mono text-muted-foreground">
                {day.totalFocusMinutes}m
              </span>
            </div>
          );
        })}
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-3 gap-3">
        <div className="rounded-xl bg-muted/50 p-3 text-center">
          <p className="text-lg font-bold text-foreground">{currentStreak}</p>
          <p className="text-[10px] text-muted-foreground">Current Streak</p>
        </div>
        <div className="rounded-xl bg-muted/50 p-3 text-center">
          <p className="text-lg font-bold text-foreground">{bestStreak}</p>
          <p className="text-[10px] text-muted-foreground">Best Streak</p>
        </div>
        <div className="rounded-xl bg-muted/50 p-3 text-center">
          <p className="text-lg font-bold text-foreground">
            {progress.filter((d) => d.streak).length}
          </p>
          <p className="text-[10px] text-muted-foreground">Active Days</p>
        </div>
      </div>
    </section>
  );
}

function calculateStreak(progress: typeof mockWeekProgress): number {
  let streak = 0;
  for (let i = progress.length - 1; i >= 0; i--) {
    if (progress[i].streak) {
      streak++;
    } else {
      break;
    }
  }
  return streak;
}
