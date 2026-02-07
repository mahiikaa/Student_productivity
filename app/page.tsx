"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { AppSidebar } from "@/components/app-sidebar";
import { AppHeader } from "@/components/app-header";
import { DailyPlanner } from "@/components/daily-planner";
import { TaskList } from "@/components/task-list";
import { FocusTimer } from "@/components/focus-timer";
import { StreakTracker } from "@/components/streak-tracker";
import { ProgressOverview } from "@/components/progress-overview";
import { NotesPanel } from "@/components/notes-panel";
import { X } from "lucide-react";

export default function Page() {
  const [activeSection, setActiveSection] = useState("planner");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="flex h-dvh overflow-hidden bg-background">
      {/* Desktop sidebar */}
      <div className="hidden md:block">
        <AppSidebar
          activeSection={activeSection}
          onSectionChange={setActiveSection}
        />
      </div>

      {/* Mobile sidebar overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex md:hidden">
          <div
            className="fixed inset-0 bg-foreground/20"
            onClick={() => setMobileMenuOpen(false)}
            onKeyDown={(e) => {
              if (e.key === "Escape") setMobileMenuOpen(false);
            }}
            role="button"
            tabIndex={0}
            aria-label="Close menu"
          />
          <div className="relative z-10 h-full">
            <AppSidebar
              activeSection={activeSection}
              onSectionChange={(section) => {
                setActiveSection(section);
                setMobileMenuOpen(false);
              }}
            />
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              className="absolute right-2 top-2 rounded-lg p-1.5 text-muted-foreground hover:bg-secondary"
              aria-label="Close menu"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {/* Main content */}
      <div className="flex flex-1 flex-col overflow-hidden">
        <AppHeader onMenuToggle={() => setMobileMenuOpen(true)} />

        <main className="flex-1 overflow-y-auto">
          <div className="mx-auto max-w-5xl p-4 md:p-6">
            {activeSection === "planner" && (
              <div className="flex flex-col gap-6 lg:flex-row">
                <div className="flex-1">
                  <DailyPlanner />
                </div>
                <div className="lg:w-80">
                  <div className="rounded-xl border border-border bg-card p-4">
                    <FocusTimer />
                  </div>
                </div>
              </div>
            )}

            {activeSection === "tasks" && <TaskList />}

            {activeSection === "focus" && (
              <div className="mx-auto max-w-md">
                <div className="rounded-xl border border-border bg-card p-6">
                  <FocusTimer />
                </div>
              </div>
            )}

            {activeSection === "progress" && <ProgressOverview />}

            {activeSection === "notes" && <NotesPanel />}

            {activeSection === "streaks" && <StreakTracker />}
          </div>
        </main>
      </div>
    </div>
  );
}
