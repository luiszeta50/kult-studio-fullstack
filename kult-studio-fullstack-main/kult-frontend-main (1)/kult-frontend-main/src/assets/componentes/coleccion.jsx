import { useEffect, useState } from "react";

export default function Coleccion({ onAgregarCarrito, onVerDetalle }) {
  const [productos, setProductos] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [categoriaSeleccionada, setCategoriaSeleccionada] = useState("");
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    let activo = true;
    Promise.all([
      fetch("https://kult-studio-fullstack-production.up.railway.app/api/
productos").then((r) => r.json()),
      fetch("https://kult-studio-fullstack-production.up.railway.app/api/
categorias").then((r) => r.json()),
    ])
      .then(([prods, cats]) => {
        if (activo) {
          setProductos(Array.isArray(prods) ? prods : []);
          setCategorias(Array.isArray(cats) ? cats : []);
          setCargando(false);
        }
      })
      .catch(() => {
        if (activo) setCargando(false);
      });

    return () => {
      activo = false;
    };
  }, []);

  const productosFiltrados = categoriaSeleccionada
    ? productos.filter((p) => String(p.categoria?.id) === categoriaSeleccionada)
    : productos;

  return (
    <section style={{ padding: "2rem", fontFamily: "sans-serif" }}>
      <h2>Colección de Productos</h2>

      <div style={{ marginBottom: "1.5rem" }}>
        <label>Filtrar por categoría: </label>
        <select
          value={categoriaSeleccionada}
          onChange={(e) => setCategoriaSeleccionada(e.target.value)}
          style={{ padding: "8px" }}
        >
          <option value="">Todas las categorías</option>
          {categorias.map((c) => (
            <option key={c.id} value={c.id}>
              {c.nombre}
            </option>
          ))}
        </select>
      </div>

      {cargando ? (
        <p>Cargando colección...</p>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: "1rem" }}>
          {productosFiltrados.map((prod) => (
            <div key={prod.id} style={{ border: "1px solid #ddd", borderRadius: "8px", padding: "1rem" }}>
              <h3>{prod.nombre}</h3>
              <p>{prod.descripcion}</p>
              <p><strong>${prod.precio}</strong></p>
              <div style={{ display: "flex", gap: "8px" }}>
                {onVerDetalle && (
                  <button onClick={() => onVerDetalle(prod)}>Ver ficha</button>
                )}
                {onAgregarCarrito && (
                  <button onClick={() => onAgregarCarrito(prod)}>Agregar</button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
