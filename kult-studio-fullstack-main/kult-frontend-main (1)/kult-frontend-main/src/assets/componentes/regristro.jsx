import { useState } from "react";

export default function Registro() {
  const [usuario, setUsuario] = useState({ nombre: "", email: "", password: "" });
  const [estado, setEstado] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("https://kult-studio-fullstack-production.up.railway.app/api/
usuarios", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(usuario),
      });
      if (!res.ok) throw new Error();
      setEstado("Usuario registrado correctamente.");
      setUsuario({ nombre: "", email: "", password: "" });
    } catch {
      setEstado("No se pudo conectar con /api/usuarios.");
    }
  };

  return (
    <div style={{ maxWidth: "400px", margin: "2rem auto", fontFamily: "sans-serif" }}>
      <h2>Registro de Usuario</h2>
      {estado && <p>{estado}</p>}
      <form onSubmit={handleSubmit} style={{ display: "grid", gap: "10px" }}>
        <input
          type="text"
          placeholder="Nombre completo"
          value={usuario.nombre}
          onChange={(e) => setUsuario({ ...usuario, nombre: e.target.value })}
          required
        />
        <input
          type="email"
          placeholder="Correo electrónico"
          value={usuario.email}
          onChange={(e) => setUsuario({ ...usuario, email: e.target.value })}
          required
        />
        <input
          type="password"
          placeholder="Contraseña"
          value={usuario.password}
          onChange={(e) => setUsuario({ ...usuario, password: e.target.value })}
          required
        />
        <button type="submit">Registrarse</button>
      </form>
    </div>
  );
}
