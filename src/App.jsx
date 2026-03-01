import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("tasks");
    return saved ? JSON.parse(saved) : [];
  });

  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState("Low");
  const [dueDate, setDueDate] = useState("");

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = () => {
    if (title.trim() === "") return;

    const newTask = {
      id: Date.now(),
      title: title,
      status: "todo",
      priority: priority,
      dueDate: dueDate,
    };

    setTasks([...tasks, newTask]);
    setTitle("");
    setPriority("Low");
    setDueDate("");
  };

  const updateStatus = (id, newStatus) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, status: newStatus } : task
      )
    );
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const renderTasks = (status) => {
    return tasks
      .filter((task) => task.status === status)
      .map((task) => (
        <div
          key={task.id}
          style={{
            background: "white",
            padding: "10px",
            marginBottom: "10px",
            borderLeft:
              task.priority === "High"
                ? "5px solid red"
                : task.priority === "Medium"
                ? "5px solid orange"
                : "5px solid green",
          }}
        >
          <p><strong>{task.title}</strong></p>
          <p>Priority: {task.priority}</p>
          <p>Due: {task.dueDate || "No date"}</p>

          <select
            value={task.status}
            onChange={(e) => updateStatus(task.id, e.target.value)}
          >
            <option value="todo">Todo</option>
            <option value="inprogress">In Progress</option>
            <option value="done">Done</option>
          </select>

          <button
            onClick={() => deleteTask(task.id)}
            style={{ marginLeft: "10px" }}
          >
            Delete
          </button>
        </div>
      ));
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Kanban Board</h1>

      <div style={{ marginBottom: "20px" }}>
        <input
          type="text"
          placeholder="Enter task title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
          style={{ marginLeft: "10px" }}
        >
          <option value="Low">Low</option>
          <option value="Medium">Medium</option>
          <option value="High">High</option>
        </select>

        <input
          type="date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
          style={{ marginLeft: "10px" }}
        />

        <button onClick={addTask} style={{ marginLeft: "10px" }}>
          Add Task
        </button>
      </div>

      <div style={{ display: "flex", gap: "20px" }}>
        <div style={{ flex: 1, background: "#f4f4f4", padding: "10px" }}>
          <h2>
            Todo ({tasks.filter((t) => t.status === "todo").length})
          </h2>
          {renderTasks("todo")}
        </div>

        <div style={{ flex: 1, background: "#f4f4f4", padding: "10px" }}>
          <h2>
            In Progress ({tasks.filter((t) => t.status === "inprogress").length})
          </h2>
          {renderTasks("inprogress")}
        </div>

        <div style={{ flex: 1, background: "#f4f4f4", padding: "10px" }}>
          <h2>
            Done ({tasks.filter((t) => t.status === "done").length})
          </h2>
          {renderTasks("done")}
        </div>
      </div>
    </div>
  );
}

export default App;