# Scalable React To-Do Application

A modern, production-ready To-Do application built with **React 18** and **Vite**. This project demonstrates advanced state management, client-side routing, and interactive UI features like drag-and-drop.

## Features

### Core Functionality

- **Full CRUD:** Add, view, edit, and delete tasks seamlessly.
- **Status Toggling:** Quickly mark tasks as "Completed" or "Pending."
- **Search & Filter:** Real-time search by title and filtering by task status (All/Completed/Pending).
- **Persistence:** Data is automatically saved to and synced from `localStorage`.

### Bonus Features

- **Drag-and-Drop Reordering:** Manually reorder tasks using a smooth drag-and-drop interface powered by `@hello-pangea/dnd`.
- **Dark Mode:** A built-in theme toggle to switch between Light and Dark modes.
- **Task Priority:** Visual indicators for **High**, **Medium**, and **Low** priority levels.
- **Data Portability:** Export your entire task list to a `.json` file or import tasks from a JSON file.

---

## Tech Stack & Architecture

### Frontend

- **React (Vite):** Fast development environment and optimized production builds.
- **React Router v6:** Handles navigation between the Home, Add, and Edit views.
- **Tailwind CSS:** For a clean, responsive, and mobile-friendly design.

### State Management

The app uses a **Context API + useReducer** pattern to manage state globally. This separates business logic (the "how" of updating data) from the UI (the "what" users see).

### Folder Structure

```text
/src
  /components  # Reusable UI components (TodoItem, Header, etc.)
  /pages       # Main views (Home, AddTodo, EditTodo)
  /context     # Global state logic (TodoContext.jsx)
  /utils       # Logic helpers (localStorage and JSON export/import)
  /App.jsx     # Route definitions and layout
```

# Getting Started

Follow these steps to get the To-Do application up and running on your local machine.

### 1. Clone the Project

```bash
git clone <your-repository-url>
cd react-todo
```

### 2. Install Dependencies

This will install React, Tailwind CSS, React Router, and the Drag-and-Drop libraries.Bashnpm install

### 3. Run the Development Server

```bash
npm run dev
```

### 4. View the App

Once the server starts, click the link in your terminal or go to:http://localhost:5173
