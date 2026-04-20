import { supabase } from './supabase'
import { useState, useEffect } from "react";
import { PieChart, Pie, Cell, Tooltip } from "recharts";

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [form, setForm] = useState({
    title: "",
    priority: "Low",
    deadline: "",
    status: "pending",
    assignedTo: "",
    email: ""
  });

  // load data dari localStorage
  useEffect(() => {
    const saved = localStorage.getItem("tasks");
    if (saved) {
      setTasks(JSON.parse(saved));
    }
  }, []);

  // simpan ke localStorage
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = () => {
    if (!form.title) return;
    setTasks([...tasks, { ...form, id: Date.now() }]);
    setForm({
      title: "",
      priority: "Low",
      deadline: "",
      status: "pending",
      assignedTo: "",
      email: ""
    });
  };

  const updateStatus = (id, status) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, status } : t));
  };

  const columns = [
    { key: "pending", title: "Pending" },
    { key: "progress", title: "Progress" },
    { key: "done", title: "Done" }
  ];

  // DATA UNTUK CHART
  const chartData = [
    {
      name: "Pending",
      value: tasks.filter(t => t.status === "pending").length
    },
    {
      name: "Progress",
      value: tasks.filter(t => t.status === "progress").length
    },
    {
      name: "Done",
      value: tasks.filter(t => t.status === "done").length
    }
  ];

  return (
    <div style={{ padding: 20 }}>
      <h1>Task Dashboard</h1>

      {/* FORM INPUT */}
      <div style={{ marginBottom: 20 }}>
        <input
          placeholder="Task title"
          value={form.title}
          onChange={e => setForm({ ...form, title: e.target.value })}
        />

        <input
          placeholder="Nama"
          value={form.assignedTo}
          onChange={e => setForm({ ...form, assignedTo: e.target.value })}
        />

        <input
          placeholder="Email"
          value={form.email}
          onChange={e => setForm({ ...form, email: e.target.value })}
        />

        <select
          value={form.priority}
          onChange={e => setForm({ ...form, priority: e.target.value })}
        >
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
        </select>

        <input
          type="date"
          value={form.deadline}
          onChange={e => setForm({ ...form, deadline: e.target.value })}
        />

        <button onClick={addTask}>Add Task</button>
      </div>

      {/* CHART */}
      <h2>Progress Overview</h2>
      <PieChart width={300} height={300}>
        <Pie data={chartData} dataKey="value" outerRadius={100}>
          <Cell fill="#facc15" />
          <Cell fill="#3b82f6" />
          <Cell fill="#22c55e" />
        </Pie>
        <Tooltip />
      </PieChart>

      {/* KANBAN BOARD */}
      <div style={{ display: "flex", gap: 20, marginTop: 20 }}>
        {columns.map(col => (
          <div key={col.key} style={{ flex: 1 }}>
            <h2>{col.title}</h2>

            {tasks
              .filter(t => t.status === col.key)
              .map(task => (
                <div
                  key={task.id}
                  style={{
                    border: "1px solid #ccc",
                    marginBottom: 10,
                    padding: 10
                  }}
                >
                  <b>{task.title}</b>
                  <div>By: {task.assignedTo}</div>
                  <div>Email: {task.email}</div>
                  <div>Priority: {task.priority}</div>
                  <div>Deadline: {task.deadline || "-"}</div>

                  <div style={{ marginTop: 5 }}>
                    <button onClick={() => updateStatus(task.id, "pending")}>
                      P
                    </button>
                    <button onClick={() => updateStatus(task.id, "progress")}>
                      PR
                    </button>
                    <button onClick={() => updateStatus(task.id, "done")}>
                      D
                    </button>
                  </div>
                </div>
              ))}
          </div>
        ))}
      </div>
    </div>
  );
}