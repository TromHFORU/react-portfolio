import { useState, useEffect } from "react";
import "./TaskManager.css";

const STORAGE_KEY = "portfolio_tasks_v1";

export default function TaskManager() {
  // Load saved tasks from localStorage on initial render
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved
      ? JSON.parse(saved)
      : [
          {
            id: 1,
            title: "Finish React Portfolio Website",
            category: "Development",
            dueDate: "2026-12-30",
            completed: false,
          },
          {
            id: 2,
            title: "Review REST API Integration",
            category: "Study",
            dueDate: "2026-12-28",
            completed: true,
          },
        ];
  });

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Development");
  const [dueDate, setDueDate] = useState("");
  const [filterStatus, setFilterStatus] = useState("All");
  const [filterCategory, setFilterCategory] = useState("All");

  // Save to localStorage whenever tasks change
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }, [tasks]);

  const handleAddTask = (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    const newTask = {
      id: Date.now(),
      title: title.trim(),
      category,
      dueDate,
      completed: false,
    };

    setTasks([newTask, ...tasks]);
    setTitle("");
    setDueDate("");
  };

  const toggleComplete = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const clearCompleted = () => {
    setTasks(tasks.filter((task) => !task.completed));
  };

  // Filter tasks by completion status & category
  const filteredTasks = tasks.filter((task) => {
    const matchesStatus =
      filterStatus === "All" ||
      (filterStatus === "Completed" && task.completed) ||
      (filterStatus === "Pending" && !task.completed);

    const matchesCategory =
      filterCategory === "All" || task.category === filterCategory;

    return matchesStatus && matchesCategory;
  });

  const completedCount = tasks.filter((t) => t.completed).length;

  return (
    <section className="tasks-page">
      <div className="tasks-container">
        <span className="section-badge">Productivity App</span>
        <h1 className="section-title">Task Manager</h1>
        <p className="tasks-subtitle">
          Organize your tasks by category and due date—automatically saved in
          your browser.
        </p>

        {/* Add New Task Form */}
        <form className="task-form" onSubmit={handleAddTask}>
          <input
            type="text"
            placeholder="What needs to be done?"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="Development">Development</option>
            <option value="Study">Study</option>
            <option value="Personal">Personal</option>
            <option value="Work">Work</option>
          </select>

          <input
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
          />

          <button type="submit" className="add-task-btn">
            + Add Task
          </button>
        </form>

        {/* Filter & Stats Bar */}
        <div className="tasks-controls">
          <div className="status-tabs">
            {["All", "Pending", "Completed"].map((status) => (
              <button
                key={status}
                type="button"
                className={filterStatus === status ? "active" : ""}
                onClick={() => setFilterStatus(status)}
              >
                {status}
              </button>
            ))}
          </div>

          <select
            className="category-filter"
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
          >
            <option value="All">All Categories</option>
            <option value="Development">Development</option>
            <option value="Study">Study</option>
            <option value="Personal">Personal</option>
            <option value="Work">Work</option>
          </select>
        </div>

        {/* Task List */}
        <div className="task-list">
          {filteredTasks.length > 0 ? (
            filteredTasks.map((task) => (
              <div
                key={task.id}
                className={`task-item ${task.completed ? "completed" : ""}`}
              >
                <div className="task-left">
                  <input
                    type="checkbox"
                    checked={task.completed}
                    onChange={() => toggleComplete(task.id)}
                  />
                  <div className="task-info">
                    <span className="task-title">{task.title}</span>
                    <div className="task-meta">
                      <span className="task-category">{task.category}</span>
                      {task.dueDate && (
                        <span className="task-date">Due: {task.dueDate}</span>
                      )}
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  className="delete-btn"
                  onClick={() => deleteTask(task.id)}
                  aria-label="Delete task"
                >
                  ✕
                </button>
              </div>
            ))
          ) : (
            <p className="empty-tasks">No tasks match your current filter.</p>
          )}
        </div>

        {/* Footer Summary */}
        {tasks.length > 0 && (
          <div className="tasks-footer">
            <span>
              {completedCount} of {tasks.length} tasks completed
            </span>
            {completedCount > 0 && (
              <button
                type="button"
                className="clear-btn"
                onClick={clearCompleted}
              >
                Clear Completed
              </button>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
