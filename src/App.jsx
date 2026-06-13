import { useState } from "react";
import "./App.css";

function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState("");

  const addTask = () => {
    if (!task.trim()) return;

    const newTask = {
      id: Date.now(),
      text: task,
      completed: false,
    };

    setTasks([...tasks, newTask]);
    setTask("");
  };

  const toggleTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const startEdit = (task) => {
    setEditingId(task.id);
    setEditText(task.text);
  };

  const saveEdit = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id
          ? { ...task, text: editText }
          : task
      )
    );

    setEditingId(null);
  };

  const completedCount = tasks.filter(
    (task) => task.completed
  ).length;

  return (
    <div className="container">
      <div className="card">
        <h1>Lista de tareas</h1>
        <p>Organiza tu día de manera inteligente</p>

        <div className="stats">
          <span>Total: {tasks.length}</span>
          <span>Completadas: {completedCount}</span>
        </div>

        <div className="input-group">
          <input
            type="text"
            placeholder="Nueva tarea..."
            value={task}
            onChange={(e) => setTask(e.target.value)}
          />

          <button onClick={addTask}>
            Agregar
          </button>
        </div>

        <div className="tasks">
          {tasks.map((task) => (
            <div
              key={task.id}
              className="task"
            >
              <input
                type="checkbox"
                checked={task.completed}
                onChange={() =>
                  toggleTask(task.id)
                }
              />

              {editingId === task.id ? (
                <>
                  <input
                    className="edit-input"
                    value={editText}
                    onChange={(e) =>
                      setEditText(e.target.value)
                    }
                  />

                  <button
                    className="save"
                    onClick={() =>
                      saveEdit(task.id)
                    }
                  >
                    Guardar
                  </button>
                </>
              ) : (
                <>
                  <span
                    className={
                      task.completed
                        ? "completed"
                        : ""
                    }
                  >
                    {task.text}
                  </span>

                  <button
                    className="edit"
                    onClick={() =>
                      startEdit(task)
                    }
                  >
                    Editar
                  </button>
                </>
              )}

              <button
                className="delete"
                onClick={() =>
                  deleteTask(task.id)
                }
              >
                Eliminar
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;