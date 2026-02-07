export type EnergyLevel = "low" | "medium" | "high";
export type BlockType = "study" | "break" | "revision";
export type Priority = "low" | "medium" | "high" | "urgent";
export type TaskStatus = "todo" | "in-progress" | "done";

export interface TimeBlock {
  id: string;
  type: BlockType;
  label: string;
  startTime: string;
  endTime: string;
  taskId?: string;
  energyLevel: EnergyLevel;
}

export interface Task {
  id: string;
  title: string;
  subject: string;
  priority: Priority;
  difficulty: 1 | 2 | 3 | 4 | 5;
  status: TaskStatus;
  deadline: string;
  estimatedMinutes: number;
  completedMinutes: number;
  notes: string;
  createdAt: string;
}

export interface FocusSession {
  id: string;
  taskId: string;
  duration: number; // in minutes
  completedAt: string;
  type: "focus" | "short-break" | "long-break";
}

export interface DayProgress {
  date: string;
  totalFocusMinutes: number;
  tasksCompleted: number;
  sessionsCompleted: number;
  streak: boolean;
}

export interface StudyNote {
  id: string;
  taskId: string;
  content: string;
  createdAt: string;
}
