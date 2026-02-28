// src/services/gamification.service.ts

import { db } from "@/lib/db";

/**
 * Menyelesaikan task:
 * - cek apakah task sudah pernah diselesaikan
 * - set completed
 * - tambah XP user
 * - update level (simple rule)
 */
export async function completeTask(userId: number, taskId: number) {
  const conn = await db.getConnection();

  try {
    await conn.beginTransaction();

    // cek task sudah selesai atau belum
    const [existing] = await conn.query<any[]>(
      `
      SELECT completed
      FROM user_tasks
      WHERE user_id = ? AND task_id = ?
      `,
      [userId, taskId]
    );

    if (existing.length > 0 && existing[0].completed === 1) {
      throw new Error("Task already completed");
    }

    // ambil reward xp dari task
    const [taskRows] = await conn.query<any[]>(
      `
      SELECT xp
      FROM tasks
      WHERE id = ?
      `,
      [taskId]
    );

    if (taskRows.length === 0) {
      throw new Error("Task not found");
    }

    const rewardXp = taskRows[0].xp;

    // insert / update user_tasks
    await conn.query(
      `
      INSERT INTO user_tasks (user_id, task_id, completed)
      VALUES (?, ?, 1)
      ON DUPLICATE KEY UPDATE completed = 1
      `,
      [userId, taskId]
    );

    // ambil data user sekarang
    const [userRows] = await conn.query<any[]>(
      `
      SELECT xp, level
      FROM users
      WHERE id = ?
      `,
      [userId]
    );

    if (userRows.length === 0) {
      throw new Error("User not found");
    }

    let currentXp = userRows[0].xp + rewardXp;
    let currentLevel = userRows[0].level;

    /**
     * aturan level sederhana:
     * setiap 100 XP = naik 1 level
     */
    const newLevel = Math.floor(currentXp / 100) + 1;

    if (newLevel > currentLevel) {
      currentLevel = newLevel;
    }

    await conn.query(
      `
      UPDATE users
      SET xp = ?, level = ?
      WHERE id = ?
      `,
      [currentXp, currentLevel, userId]
    );

    await conn.commit();

    return {
      success: true,
      xp: currentXp,
      level: currentLevel,
      rewardXp,
    };
  } catch (error) {
    await conn.rollback();
    throw error;
  } finally {
    conn.release();
  }
}

/**
 * Ambil progress user (untuk dashboard / profile)
 */
export async function getUserProgress(userId: number) {
  const [rows] = await db.query<any[]>(
    `
    SELECT id, name, xp, level
    FROM users
    WHERE id = ?
    `,
    [userId]
  );

  if (rows.length === 0) {
    return null;
  }

  return rows[0];
}