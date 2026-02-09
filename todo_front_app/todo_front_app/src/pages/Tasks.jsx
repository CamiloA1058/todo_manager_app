import { useEffect, useState } from "react";
import api from "../api/api";

function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState("");

  const loadTasks = async () => {
    const res = await api.get("/tasks/");
    setTasks(res.data);
  };

  const createTask = async () => {
    if (!title.trim()) return;
    await api.post("/tasks/", { title });
    setTitle("");
    loadTasks();
  };

  const deleteTask = async (id) => {
    await api.delete(`/tasks/${id}/`);
    loadTasks();
  };

  const updateTask = async (id) => {
    if (!editTitle.trim()) return;
    await api.patch(`/tasks/${id}/`, { title: editTitle });
    setEditingId(null);
    setEditTitle("");
    loadTasks();
  };

  useEffect(() => {
    loadTasks();
  }, []);

  return (
    <div>
      <h2>Mis tareas</h2>

      <input
        placeholder="Nueva tarea"
        value={title}
        onChange={e => setTitle(e.target.value)}
      />
      <button onClick={createTask}>Agregar</button>

      <ul>
        {tasks.map(task => (
          <li key={task.id}>
            {editingId === task.id ? (
              <>
                <input
                  value={editTitle}
                  onChange={e => setEditTitle(e.target.value)}
                />
                <button onClick={() => updateTask(task.id)}>Guardar</button>
                <button onClick={() => setEditingId(null)}>Eliminar</button>
              </>
            ) : (
              <>
                {task.title}
                <button onClick={() => {
                  setEditingId(task.id);
                  setEditTitle(task.title);
                }}>
                  Editar
                </button>
                <button onClick={() => deleteTask(task.id)}>Eliminar</button>
              </>
            )}
          </li>
        ))}
      </ul>

      <button onClick={() => {
        localStorage.removeItem("token");
        window.location.href = "/";
      }}>
        Cerrar sesión
      </button>
    </div>
  );
}

export default Tasks;
