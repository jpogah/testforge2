import { NextResponse } from "next/server";
import db from "@/lib/db";

export async function GET() {
  const todos = db.prepare("SELECT * FROM todos ORDER BY created_at DESC").all();
  return NextResponse.json(todos);
}

export async function POST(request: Request) {
  const body = await request.json();
  const { title, description } = body;

  if (!title || typeof title !== "string" || title.trim().length === 0) {
    return NextResponse.json(
      { error: "Title is required" },
      { status: 400 }
    );
  }

  const stmt = db.prepare(
    "INSERT INTO todos (title, description) VALUES (?, ?)"
  );
  const result = stmt.run(title.trim(), description ?? null);

  const todo = db
    .prepare("SELECT * FROM todos WHERE id = ?")
    .get(result.lastInsertRowid);

  return NextResponse.json(todo, { status: 201 });
}
