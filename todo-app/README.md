# TODO App

A full-stack TODO web application built with Next.js, TypeScript, Tailwind CSS, and SQLite. Manage your tasks with a clean, responsive interface and persistent storage.

## Features

- Create todos with title and description
- Mark todos as complete/incomplete
- Edit todo details inline
- Delete todos
- Persistent storage with SQLite
- Responsive modern UI

## Tech Stack

- **Next.js 14+** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **SQLite** (better-sqlite3)

## Prerequisites

- Node.js 18+

## Installation

```bash
git clone <repository-url>
cd todo-app
npm install
```

## How to Run

```bash
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000) in your browser.

## API Endpoints

| Route | Method | Description |
|---|---|---|
| `/api/todos` | GET | Retrieve all todos |
| `/api/todos` | POST | Create a new todo |
| `/api/todos/[id]` | GET | Retrieve a single todo by ID |
| `/api/todos/[id]` | PUT | Update a todo by ID |
| `/api/todos/[id]` | DELETE | Delete a todo by ID |
