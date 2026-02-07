"use client";

import { cn } from "@/lib/utils";
import type { TimeBlock } from "@/lib/types";
import { mockTimeBlocks } from "@/lib/mock-data";
import { Clock, Zap, Battery, BatteryLow } from "lucide-react";

const blockTypeStyles: Record<string, string> = {
  study: "border-l-primary bg-primary/5",
  break: "border-l-accent bg-accent/5",
  revision: "border-l-chart-2 bg-chart-2/5",
};

const blockTypeLabels: Record<string, string> = {
  study: "Study",
  break: "Break",
  revision: "Revision",
};

function EnergyIndicator({ level }: { level: string }) {
  if (level === "high")
    return <Zap className="h-3.5 w-3.5 text-chart-4" aria-label="High energy" />;
  if (level === "medium")
    return <Battery className="h-3.5 w-3.5 text-chart-2" aria-label="Medium energy" />;
  return <BatteryLow className="h-3.5 w-3.5 text-muted-foreground" aria-label="Low energy" />;
}

export function DailyPlanner() {
  const timeBlocks: TimeBlock[] = mockTimeBlocks;

  const currentHour = new Date().getHours();
  const currentMinute = new Date().getMinutes();
  const currentTimeStr = `${currentHour.toString().padStart(2, "0")}:${currentMinute.toString().padStart(2, "0")}`;

  return (
    <section aria-label="Daily Focus Planner">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold text-foreground">
            Today&apos;s Flow
          </h2>
          <p className="text-sm text-muted-foreground">
            Your study blocks for the day
          </p>
        </div>
        <div className="flex items-center gap-4 text-xs text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-primary" />
            Study
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-accent" />
            Break
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-chart-2" />
            Revision
          </span>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        {timeBlocks.map((block) => {
          const isActive =
            currentTimeStr >= block.startTime &&
            currentTimeStr < block.endTime;

          return (
            <div
              key={block.id}
              className={cn(
                "flex items-center gap-4 rounded-xl border-l-4 px-4 py-3 transition-all",
                blockTypeStyles[block.type],
                isActive && "ring-2 ring-primary/20 shadow-sm"
              )}
            >
              <div className="flex flex-col items-center text-xs font-mono text-muted-foreground">
                <span>{block.startTime}</span>
                <span className="my-0.5 h-3 w-px bg-border" />
                <span>{block.endTime}</span>
              </div>

              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <h3 className="text-sm font-medium text-foreground">
                    {block.label}
                  </h3>
                  {isActive && (
                    <span className="rounded-full bg-primary/15 px-2 py-0.5 text-[10px] font-medium text-primary">
                      Now
                    </span>
                  )}
                </div>
                <span className="text-xs text-muted-foreground">
                  {blockTypeLabels[block.type]}
                </span>
              </div>

              <div className="flex items-center gap-1.5">
                <EnergyIndicator level={block.energyLevel} />
                <Clock className="h-3.5 w-3.5 text-muted-foreground" />
                <span className="text-xs text-muted-foreground">
                  {getDuration(block.startTime, block.endTime)}m
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

function getDuration(start: string, end: string): number {
  const [sh, sm] = start.split(":").map(Number);
  const [eh, em] = end.split(":").map(Number);
  return eh * 60 + em - (sh * 60 + sm);
}
