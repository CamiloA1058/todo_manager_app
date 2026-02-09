import { useState } from "react";
import api from "../api/api";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post("/auth/login/", { username, password });
      localStorage.setItem("token", res.data.access);
      window.location.href = "/tasks";
    } catch {
      alert("Credenciales inválidas");
    }
  };

  return (
    <form onSubmit={handleLogin}>
      <h2>Login</h2>
      <input placeholder="Usuario" onChange={e => setUsername(e.target.value)} />
      <input type="password" placeholder="Password" onChange={e => setPassword(e.target.value)} />
      <button>Ingresar</button>
    </form>
  );
}

export default Login;
