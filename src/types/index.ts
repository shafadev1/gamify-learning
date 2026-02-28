// src/types/index.ts

export type User = {
  id: number;
  name: string;
  xp: number;
  level: number;
};

export type Task = {
  id: number;
  title: string;
  xp: number;
  completed: boolean;
};

export type Progress = {
  userId: number;
  totalTasks: number;
  completedTasks: number;
  percentage: number;
};

export type Badge = {
  id: number;
  title: string;
  description: string;
  earned: boolean;
};