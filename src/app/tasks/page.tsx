"use client";

import { useEffect, useState } from "react";

type Task = {
  id: number;
  title: string;
  xp: number;
  completed: boolean;
};

export default function TasksPage() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);

  const userId = 1;

  async function fetchTasks() {
    try {
      const res = await fetch(
        `http://localhost:3000/api/tasks?userId=${userId}`,
        { cache: "no-store" }
      );
      const data = await res.json();
      setTasks(data.tasks);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchTasks();
  }, []);

  async function handleComplete(taskId: number) {
    try {
      await fetch("http://localhost:3000/api/gamification", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          userId,
          taskId,
        }),
      });

      fetchTasks();
    } catch (error) {
      console.error(error);
    }
  }

  return (
    <main
      style={{
        minHeight: "100vh",
        backgroundColor: "#1B3C53",
        padding: 32,
        color: "#ffffff",
        fontFamily: "sans-serif",
      }}
    >
      <h1 style={{ fontSize: 28, marginBottom: 8 }}>Tasks</h1>
      <p style={{ color: "#D2C1B6", marginBottom: 32 }}>
        Daftar tugas untuk meningkatkan level dan XP
      </p>

      {loading ? (
        <p>Memuat data...</p>
      ) : (
        <div
          style={{
            maxWidth: 720,
            display: "flex",
            flexDirection: "column",
            gap: 16,
          }}
        >
          {tasks.map((task) => (
            <div
              key={task.id}
              style={{
                backgroundColor: "#234C6A",
                borderRadius: 14,
                padding: 18,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                opacity: task.completed ? 0.6 : 1,
              }}
            >
              <div>
                <div style={{ fontWeight: 600, marginBottom: 4 }}>
                  {task.title}
                </div>
                <div style={{ color: "#D2C1B6", fontSize: 14 }}>
                  Reward: {task.xp} XP
                </div>
              </div>

              {task.completed ? (
                <span
                  style={{
                    color: "#D2C1B6",
                    fontSize: 14,
                  }}
                >
                  Selesai
                </span>
              ) : (
                <button
                  onClick={() => handleComplete(task.id)}
                  style={{
                    backgroundColor: "#456882",
                    border: "none",
                    color: "#ffffff",
                    padding: "8px 14px",
                    borderRadius: 8,
                    cursor: "pointer",
                    fontWeight: 600,
                  }}
                >
                  Selesaikan
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </main>
  );
}