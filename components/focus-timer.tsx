"use client";

import { useState, useEffect, useCallback } from "react";
import { cn } from "@/lib/utils";
import { Play, Pause, RotateCcw, SkipForward } from "lucide-react";
import { Button } from "@/components/ui/button";

type SessionType = "focus" | "short-break" | "long-break";

const sessionConfig: Record<
  SessionType,
  { label: string; defaultMinutes: number; color: string }
> = {
  focus: { label: "Focus", defaultMinutes: 25, color: "text-primary" },
  "short-break": {
    label: "Short Break",
    defaultMinutes: 5,
    color: "text-accent",
  },
  "long-break": {
    label: "Long Break",
    defaultMinutes: 15,
    color: "text-chart-2",
  },
};

const durations = [15, 20, 25, 30, 45, 60];

export function FocusTimer() {
  const [sessionType, setSessionType] = useState<SessionType>("focus");
  const [focusDuration, setFocusDuration] = useState(25);
  const [timeLeft, setTimeLeft] = useState(focusDuration * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [sessionsCompleted, setSessionsCompleted] = useState(0);

  const totalSeconds =
    sessionType === "focus"
      ? focusDuration * 60
      : sessionConfig[sessionType].defaultMinutes * 60;

  const progress = ((totalSeconds - timeLeft) / totalSeconds) * 100;

  const resetTimer = useCallback(() => {
    setIsRunning(false);
    setTimeLeft(
      sessionType === "focus"
        ? focusDuration * 60
        : sessionConfig[sessionType].defaultMinutes * 60
    );
  }, [sessionType, focusDuration]);

  useEffect(() => {
    resetTimer();
  }, [resetTimer]);

  useEffect(() => {
    if (!isRunning) return;
    if (timeLeft <= 0) {
      setIsRunning(false);
      if (sessionType === "focus") {
        setSessionsCompleted((p) => p + 1);
      }
      return;
    }
    const interval = setInterval(() => setTimeLeft((t) => t - 1), 1000);
    return () => clearInterval(interval);
  }, [isRunning, timeLeft, sessionType]);

  function skipToNext() {
    setIsRunning(false);
    if (sessionType === "focus") {
      setSessionsCompleted((p) => p + 1);
      const nextBreak =
        (sessionsCompleted + 1) % 4 === 0 ? "long-break" : "short-break";
      setSessionType(nextBreak);
    } else {
      setSessionType("focus");
    }
  }

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  const circumference = 2 * Math.PI * 90;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <section aria-label="Focus Timer" className="flex flex-col items-center">
      <h2 className="mb-1 text-xl font-semibold text-foreground">
        Focus Session
      </h2>
      <p className="mb-6 text-sm text-muted-foreground">
        {sessionsCompleted} sessions today
      </p>

      {/* Session type selector */}
      <div className="mb-6 flex gap-2">
        {(Object.keys(sessionConfig) as SessionType[]).map((type) => (
          <button
            key={type}
            type="button"
            onClick={() => {
              setSessionType(type);
              setIsRunning(false);
            }}
            className={cn(
              "rounded-full px-3 py-1 text-xs font-medium transition-colors",
              sessionType === type
                ? "bg-primary text-primary-foreground"
                : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
            )}
          >
            {sessionConfig[type].label}
          </button>
        ))}
      </div>

      {/* Duration selector (only for focus) */}
      {sessionType === "focus" && (
        <div className="mb-6 flex flex-wrap justify-center gap-2">
          {durations.map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => {
                setFocusDuration(d);
                setIsRunning(false);
              }}
              className={cn(
                "rounded-lg px-2.5 py-1 text-xs font-mono transition-colors",
                focusDuration === d
                  ? "bg-foreground text-background"
                  : "bg-muted text-muted-foreground hover:bg-muted/80"
              )}
            >
              {d}m
            </button>
          ))}
        </div>
      )}

      {/* Circular timer */}
      <div className="relative mb-6 flex items-center justify-center">
        <svg
          width="200"
          height="200"
          viewBox="0 0 200 200"
          className="-rotate-90"
          aria-hidden="true"
        >
          <circle
            cx="100"
            cy="100"
            r="90"
            fill="none"
            stroke="hsl(var(--border))"
            strokeWidth="6"
          />
          <circle
            cx="100"
            cy="100"
            r="90"
            fill="none"
            stroke="hsl(var(--primary))"
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            className="transition-all duration-1000 ease-linear"
          />
        </svg>
        <div className="absolute flex flex-col items-center">
          <span className="text-4xl font-bold font-mono text-foreground tabular-nums">
            {minutes.toString().padStart(2, "0")}:
            {seconds.toString().padStart(2, "0")}
          </span>
          <span
            className={cn(
              "mt-1 text-xs font-medium",
              sessionConfig[sessionType].color
            )}
          >
            {sessionConfig[sessionType].label}
          </span>
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center gap-3">
        <Button
          variant="outline"
          size="icon"
          onClick={resetTimer}
          aria-label="Reset timer"
          className="h-10 w-10 rounded-full bg-transparent"
        >
          <RotateCcw className="h-4 w-4" />
        </Button>
        <Button
          onClick={() => setIsRunning(!isRunning)}
          size="lg"
          className="h-12 w-12 rounded-full"
          aria-label={isRunning ? "Pause" : "Start"}
        >
          {isRunning ? (
            <Pause className="h-5 w-5" />
          ) : (
            <Play className="h-5 w-5 ml-0.5" />
          )}
        </Button>
        <Button
          variant="outline"
          size="icon"
          onClick={skipToNext}
          aria-label="Skip to next session"
          className="h-10 w-10 rounded-full bg-transparent"
        >
          <SkipForward className="h-4 w-4" />
        </Button>
      </div>

      {/* Session indicators */}
      <div className="mt-6 flex items-center gap-2">
        {Array.from({ length: 4 }).map((_, i) => (
          <span
            key={`session-${i}`}
            className={cn(
              "h-2.5 w-2.5 rounded-full transition-colors",
              i < sessionsCompleted % 4 ? "bg-primary" : "bg-border"
            )}
          />
        ))}
        <span className="ml-2 text-xs text-muted-foreground">
          {4 - (sessionsCompleted % 4)} until long break
        </span>
      </div>
    </section>
  );
}
