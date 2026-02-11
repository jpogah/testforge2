import { NextResponse } from "next/server";
import db from "@/lib/db";

type RouteParams = { params: Promise<{ id: string }> };

export async function GET(_request: Request, { params }: RouteParams) {
  const { id } = await params;
  const todo = db.prepare("SELECT * FROM todos WHERE id = ?").get(id);

  if (!todo) {
    return NextResponse.json({ error: "Todo not found" }, { status: 404 });
  }

  return NextResponse.json(todo);
}

export async function PUT(request: Request, { params }: RouteParams) {
  const { id } = await params;
  const existing = db.prepare("SELECT * FROM todos WHERE id = ?").get(id);

  if (!existing) {
    return NextResponse.json({ error: "Todo not found" }, { status: 404 });
  }

  const body = await request.json();
  const { title, description, completed } = body;

  if (title !== undefined && (typeof title !== "string" || title.trim().length === 0)) {
    return NextResponse.json(
      { error: "Title must be a non-empty string" },
      { status: 400 }
    );
  }

  const updates: string[] = [];
  const values: (string | number)[] = [];

  if (title !== undefined) {
    updates.push("title = ?");
    values.push(title.trim());
  }
  if (description !== undefined) {
    updates.push("description = ?");
    values.push(description);
  }
  if (completed !== undefined) {
    updates.push("completed = ?");
    values.push(completed ? 1 : 0);
  }

  if (updates.length === 0) {
    return NextResponse.json(
      { error: "No fields to update" },
      { status: 400 }
    );
  }

  updates.push("updated_at = CURRENT_TIMESTAMP");
  values.push(id);

  db.prepare(
    `UPDATE todos SET ${updates.join(", ")} WHERE id = ?`
  ).run(...values);

  const todo = db.prepare("SELECT * FROM todos WHERE id = ?").get(id);
  return NextResponse.json(todo);
}

export async function DELETE(_request: Request, { params }: RouteParams) {
  const { id } = await params;
  const existing = db.prepare("SELECT * FROM todos WHERE id = ?").get(id);

  if (!existing) {
    return NextResponse.json({ error: "Todo not found" }, { status: 404 });
  }

  db.prepare("DELETE FROM todos WHERE id = ?").run(id);
  return NextResponse.json({ message: "Todo deleted" });
}
