import { useEffect, useState, useCallback } from "react";

export default function Mantenimiento() {
  const [productos, setProductos] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [editandoId, setEditandoId] = useState(null);
  const [mensaje, setMensaje] = useState("");

  const [form, setForm] = useState({
    nombre: "",
    descripcion: "",
    precioBase: "",
    categoriaId: "",
  });

  const cargarDatos = useCallback(async () => {
    try {
      const [resProd, resCat] = await Promise.all([
        fetch("https://kult-studio-fullstack-production.up.railway.app/api/
productos"),
        fetch("https://kult-studio-fullstack-production.up.railway.app/api/
categorias"),
      ]);
      if (resProd.ok) setProductos(await resProd.json());
      if (resCat.ok) setCategorias(await resCat.json());
    } catch {
      setMensaje("Error de conexión con el servidor Spring Boot.");
    }
  }, []);

  useEffect(() => {
    let activo = true;
    Promise.all([
      fetch("https://kult-studio-fullstack-production.up.railway.app/api/
productos"),
      fetch("https://kult-studio-fullstack-production.up.railway.app/api/
categorias"),
    ])
      .then(async ([resProd, resCat]) => {
        if (!activo) return;
        if (resProd.ok) setProductos(await resProd.json());
        if (resCat.ok) setCategorias(await resCat.json());
      })
      .catch(() => {
        if (activo) setMensaje("Error de conexión con el servidor Spring Boot.");
      });

    return () => {
      activo = false;
    };
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMensaje("");

    const payload = {
      nombre: form.nombre,
      descripcion: form.descripcion,
      precioBase: parseFloat(form.precioBase),
      categoria: form.categoriaId ? { id: parseInt(form.categoriaId, 10) } : null,
    };

    const url = editandoId
      ? `https://kult-studio-fullstack-production.up.railway.app/api/productos/${editandoId}`
      : "https://kult-studio-fullstack-production.up.railway.app/api/
productos";
    const metodo = editandoId ? "PUT" : "POST";

    try {
      const res = await fetch(url, {
        method: metodo,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) throw new Error();

      setMensaje(
        editandoId
          ? "Producto actualizado correctamente en MySQL."
          : "Producto creado correctamente en MySQL."
      );
      setForm({ nombre: "", descripcion: "", precioBase: "", categoriaId: "" });
      setEditandoId(null);
      cargarDatos();
    } catch {
      setMensaje("No se pudo guardar el producto. Verifica consola y backend.");
    }
  };

  const handleEditar = (prod) => {
    setEditandoId(prod.id);
    setForm({
      nombre: prod.nombre || "",
      descripcion: prod.descripcion || "",
      precioBase: prod.precioBase ?? "",
      categoriaId: prod.categoria?.id || "",
    });
  };

  const handleEliminar = async (id) => {
    try {
      const res = await fetch(`https://kult-studio-fullstack-production.up.railway.app/api/productos/${id}`, {
        method: "DELETE",
      });
      if (res.ok) {
        setMensaje("Producto eliminado de la base de datos.");
        cargarDatos();
      }
    } catch {
      setMensaje("Error al eliminar el producto.");
    }
  };

  return (
    <div style={{ maxWidth: "850px", margin: "0 auto", fontFamily: "sans-serif" }}>
      <h2 style={{ textAlign: "center" }}>Mantenimiento de Productos</h2>

      {mensaje && (
        <p style={{ padding: "8px", background: "#f0f0f0", textAlign: "center" }}>
          {mensaje}
        </p>
      )}

      <form
        onSubmit={handleSubmit}
        style={{ display: "grid", gap: "10px", marginBottom: "24px" }}
      >
        <input
          type="text"
          placeholder="Nombre del producto"
          value={form.nombre}
          onChange={(e) => setForm({ ...form, nombre: e.target.value })}
          required
        />
        <input
          type="text"
          placeholder="Descripción"
          value={form.descripcion}
          onChange={(e) => setForm({ ...form, descripcion: e.target.value })}
        />
        <input
          type="number"
          step="0.01"
          placeholder="Precio"
          value={form.precioBase}
          onChange={(e) => setForm({ ...form, precioBase: e.target.value })}
          required
        />
        <select
          value={form.categoriaId}
          onChange={(e) => setForm({ ...form, categoriaId: e.target.value })}
          required
        >
          <option value="">Selecciona una categoría</option>
          {categorias.map((cat) => (
            <option key={cat.id} value={cat.id}>
              {cat.nombre}
            </option>
          ))}
        </select>

        <div style={{ display: "flex", gap: "10px" }}>
          <button type="submit">
            {editandoId ? "Actualizar Producto" : "Crear Producto"}
          </button>
          {editandoId && (
            <button
              type="button"
              onClick={() => {
                setEditandoId(null);
                setForm({ nombre: "", descripcion: "", precioBase: "", categoriaId: "" });
              }}
            >
              Cancelar
            </button>
          )}
        </div>
      </form>

      <table
        border="1"
        cellPadding="8"
        style={{ width: "100%", borderCollapse: "collapse", textAlign: "center" }}
      >
        <thead>
          <tr>
            <th>ID</th>
            <th>Nombre</th>
            <th>Categoría</th>
            <th>Precio</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {productos.map((prod) => (
            <tr key={prod.id}>
              <td>{prod.id}</td>
              <td>{prod.nombre}</td>
              <td>{prod.categoria ? prod.categoria.nombre : "Sin categoría"}</td>
              <td>${prod.precioBase}</td>
              <td>
                <button onClick={() => handleEditar(prod)} style={{ marginRight: "6px" }}>
                  Editar
                </button>
                <button onClick={() => handleEliminar(prod.id)}>Eliminar</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
