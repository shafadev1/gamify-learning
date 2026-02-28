import { NextResponse } from "next/server";
import { completeTask } from "@/services/gamification.service";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { userId, taskId } = body;

    if (!userId || !taskId) {
      return NextResponse.json(
        { message: "userId and taskId are required" },
        { status: 400 }
      );
    }

    const result = await completeTask(Number(userId), Number(taskId));

    return NextResponse.json(result);
  } catch (error: any) {
    return NextResponse.json(
      { message: error?.message || "Internal server error" },
      { status: 500 }
    );
  }
}