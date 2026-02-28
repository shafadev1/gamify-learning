import { NextResponse } from "next/server";
import { pool } from "@/lib/db";

/*
GET /api/tasks?userId=1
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
    const [rows]: any = await connection.query(
      `
      SELECT 
        t.id,
        t.title,
        t.description,
        t.point,
        CASE 
          WHEN ut.status = 'completed' THEN true
          ELSE false
        END AS completed
      FROM tasks t
      LEFT JOIN user_tasks ut
        ON ut.task_id = t.id
       AND ut.user_id = ?
      ORDER BY t.id ASC
      `,
      [userId]
    );

    return NextResponse.json({
      tasks: rows,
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