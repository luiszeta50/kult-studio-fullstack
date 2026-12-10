import { useEffect, useState } from "react";

const API_URL = "https://kult-studio-fullstack-production.up.railway.app/api/
categorias";

export default function Categoria() {
  const [categorias, setCategorias] = useState([]);
  const [nombre, setNombre] = useState("");
  const [editandoId, setEditandoId] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  // 1. GET - Listar todas las categorías desde Spring Boot
  const cargarCategorias = async () => {
    setCargando(true);
    setError("");
    try {
      const res = await fetch(API_URL);
      if (!res.ok) throw new Error("Error al obtener las categorías");
      const data = await res.json();
      setCategorias(data);
    } catch {
      setError("No se pudo conectar con el servidor (revisa que Spring Boot esté encendido).");
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    let activo = true;

    fetch(API_URL)
      .then((res) => {
        if (!res.ok) throw new Error("Error al obtener las categorías");
        return res.json();
      })
      .then((data) => {
        if (activo) {
          setCategorias(data);
          setError("");
          setCargando(false);
        }
      })
      .catch(() => {
        if (activo) {
          setError("No se pudo conectar con el servidor (revisa que Spring Boot esté encendido).");
          setCargando(false);
        }
      });

    return () => {
      activo = false;
    };
  }, []);

  // 2. POST y PUT - Crear o actualizar categoría
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!nombre.trim()) return;

    try {
      const url = editandoId ? `${API_URL}/${editandoId}` : API_URL;
      const metodo = editandoId ? "PUT" : "POST";

      const res = await fetch(url, {
        method: metodo,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nombre }),
      });

      if (!res.ok) throw new Error("Error al guardar");

      setNombre("");
      setEditandoId(null);
      cargarCategorias();
    } catch {
      setError("Ocurrió un error al guardar la categoría.");
    }
  };

  // Cargar datos en el input para editar
  const handleEditar = (cat) => {
    setEditandoId(cat.id);
    setNombre(cat.nombre);
  };

  // 3. DELETE - Eliminar categoría
  const handleEliminar = async (id) => {
    if (!window.confirm("¿Seguro que deseas eliminar esta categoría?")) return;

    try {
      const res = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error("Error al eliminar");
      cargarCategorias();
    } catch {
      setError("No se pudo eliminar (puede tener productos asociados).");
    }
  };

  return (
    <div style={{ maxWidth: "600px", margin: "2rem auto", fontFamily: "sans-serif" }}>
      <h2>Gestión de Categorías</h2>

      {error && (
        <p style={{ color: "red", background: "#ffe6e6", padding: "10px", borderRadius: "5px" }}>
          {error}
        </p>
      )}

      {/* Formulario POST / PUT */}
      <form onSubmit={handleSubmit} style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
        <input
          type="text"
          placeholder="Nombre de la categoría (ej. Camisetas)"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          style={{ flex: 1, padding: "8px" }}
        />
        <button type="submit" style={{ padding: "8px 16px", cursor: "pointer" }}>
          {editandoId ? "Actualizar" : "Agregar"}
        </button>
        {editandoId && (
          <button
            type="button"
            onClick={() => {
              setEditandoId(null);
              setNombre("");
            }}
            style={{ padding: "8px 12px", cursor: "pointer" }}
          >
            Cancelar
          </button>
        )}
      </form>

      {/* Tabla de resultados GET */}
      {cargando ? (
        <p>Cargando categorías...</p>
      ) : (
        <table border="1" cellPadding="10" style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr>
              <th>ID</th>
              <th>Nombre</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {categorias.length === 0 ? (
              <tr>
                <td colSpan="3" style={{ textAlign: "center" }}>
                  No hay categorías registradas
                </td>
              </tr>
            ) : (
              categorias.map((cat) => (
                <tr key={cat.id}>
                  <td>{cat.id}</td>
                  <td>{cat.nombre}</td>
                  <td>
                    <button onClick={() => handleEditar(cat)} style={{ marginRight: "8px" }}>
                      Editar
                    </button>
                    <button onClick={() => handleEliminar(cat.id)}>
                      Eliminar
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      )}
    </div>
  );
}
