import { NextResponse } from "next/server";
import { pool } from "@/lib/db";

/*
GET /api/progress?userId=1
*/

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const userId = searchParams.get("userId");

  if (!userId) {
    return NextResponse.json(
      { message: "userId is required" },
      { status: 400 }
    );
  }

  const connection = await pool.getConnection();

  try {
    // 1. Ambil data user (XP, level, streak)
    const [userRows]: any = await connection.query(
      `
      SELECT id, name, xp, level, streak
      FROM users
      WHERE id = ?
      `,
      [userId]
    );

    if (userRows.length === 0) {
      return NextResponse.json(
        { message: "User not found" },
        { status: 404 }
      );
    }

    const user = userRows[0];

    // 2. Hitung total task selesai
    const [completedRows]: any = await connection.query(
      `
      SELECT COUNT(*) AS totalCompleted
      FROM user_tasks
      WHERE user_id = ?
        AND status = 'completed'
      `,
      [userId]
    );

    const totalCompleted = completedRows[0].totalCompleted;

    // 3. Ambil daftar badge yang dimiliki user (opsional, tapi berguna untuk dashboard)
    const [badgeRows]: any = await connection.query(
      `
      SELECT b.id, b.name
      FROM user_badges ub
      JOIN badges b ON b.id = ub.badge_id
      WHERE ub.user_id = ?
      `,
      [userId]
    );

    return NextResponse.json({
      user: {
        id: user.id,
        name: user.name,
        xp: user.xp,
        level: user.level,
        streak: user.streak,
      },
      stats: {
        totalCompletedTasks: totalCompleted,
        totalBadges: badgeRows.length,
      },
      badges: badgeRows,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 }
    );
  } finally {
    connection.release();
  }
}