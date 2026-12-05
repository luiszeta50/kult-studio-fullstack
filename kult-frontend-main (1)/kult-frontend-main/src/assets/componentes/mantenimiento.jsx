import { useEffect, useState } from "react";

const API_PRODUCTOS = "http://localhost:8080/api/productos";
const API_CATEGORIAS = "http://localhost:8080/api/categorias";

export default function Mantenimiento() {
  const [productos, setProductos] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [form, setForm] = useState({ nombre: "", descripcion: "", precio: "", categoriaId: "" });
  const [editandoId, setEditandoId] = useState(null);

  const cargarTodo = async () => {
    try {
      const [resP, resC] = await Promise.all([fetch(API_PRODUCTOS), fetch(API_CATEGORIAS)]);
      const dataP = await resP.json();
      const dataC = await resC.json();
      setProductos(Array.isArray(dataP) ? dataP : []);
      setCategorias(Array.isArray(dataC) ? dataC : []);
    } catch {
      // Manejo silencioso si el servidor está apagado
    }
  };

  useEffect(() => {
    let activo = true;
    Promise.all([fetch(API_PRODUCTOS).then((r) => r.json()), fetch(API_CATEGORIAS).then((r) => r.json())])
      .then(([dataP, dataC]) => {
        if (activo) {
          setProductos(Array.isArray(dataP) ? dataP : []);
          setCategorias(Array.isArray(dataC) ? dataC : []);
        }
      })
      .catch(() => {});
    return () => {
      activo = false;
    };
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      nombre: form.nombre,
      descripcion: form.descripcion,
      precio: parseFloat(form.precio),
      categoria: form.categoriaId ? { id: Number(form.categoriaId) } : null,
    };

    const url = editandoId ? `${API_PRODUCTOS}/${editandoId}` : API_PRODUCTOS;
    const method = editandoId ? "PUT" : "POST";

    await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    setForm({ nombre: "", descripcion: "", precio: "", categoriaId: "" });
    setEditandoId(null);
    cargarTodo();
  };

  const handleEditar = (prod) => {
    setEditandoId(prod.id);
    setForm({
      nombre: prod.nombre || "",
      descripcion: prod.descripcion || "",
      precio: prod.precio || "",
      categoriaId: prod.categoria?.id || "",
    });
  };

  const handleEliminar = async (id) => {
    if (!window.confirm("¿Eliminar este producto?")) return;
    await fetch(`${API_PRODUCTOS}/${id}`, { method: "DELETE" });
    cargarTodo();
  };

  return (
    <div style={{ maxWidth: "800px", margin: "2rem auto", fontFamily: "sans-serif" }}>
      <h2>Mantenimiento de Productos</h2>

      <form onSubmit={handleSubmit} style={{ display: "grid", gap: "10px", marginBottom: "2rem" }}>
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
          value={form.precio}
          onChange={(e) => setForm({ ...form, precio: e.target.value })}
          required
        />
        <select
          value={form.categoriaId}
          onChange={(e) => setForm({ ...form, categoriaId: e.target.value })}
          required
        >
          <option value="">Selecciona una categoría</option>
          {categorias.map((c) => (
            <option key={c.id} value={c.id}>{c.nombre}</option>
          ))}
        </select>

        <div style={{ display: "flex", gap: "10px" }}>
          <button type="submit">{editandoId ? "Actualizar Producto" : "Crear Producto"}</button>
          {editandoId && (
            <button
              type="button"
              onClick={() => {
                setEditandoId(null);
                setForm({ nombre: "", descripcion: "", precio: "", categoriaId: "" });
              }}
            >
              Cancelar
            </button>
          )}
        </div>
      </form>

      <table border="1" cellPadding="8" style={{ width: "100%", borderCollapse: "collapse" }}>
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
          {productos.map((p) => (
            <tr key={p.id}>
              <td>{p.id}</td>
              <td>{p.nombre}</td>
              <td>{p.categoria?.nombre || "Sin categoría"}</td>
              <td>${p.precio}</td>
              <td>
                <button onClick={() => handleEditar(p)}>Editar</button>{" "}
                <button onClick={() => handleEliminar(p.id)}>Eliminar</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
