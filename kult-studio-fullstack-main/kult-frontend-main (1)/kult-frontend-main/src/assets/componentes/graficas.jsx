import { useEffect, useState } from "react";

export default function Graficas() {
  const [resumen, setResumen] = useState([]);

  useEffect(() => {
    let activo = true;
    Promise.all([
      fetch("https://kult-studio-fullstack-production.up.railway.app/api/
categorias").then((r) => r.json()),
      fetch("https://kult-studio-fullstack-production.up.railway.app/api/
productos").then((r) => r.json()),
    ])
      .then(([cats, prods]) => {
        if (!activo) return;
        const datos = (Array.isArray(cats) ? cats : []).map((cat) => {
          const cantidad = (Array.isArray(prods) ? prods : []).filter(
            (p) => p.categoria?.id === cat.id
          ).length;
          return { nombre: cat.nombre, cantidad };
        });
        setResumen(datos);
      })
      .catch(() => {});
    return () => {
      activo = false;
    };
  }, []);

  return (
    <div style={{ maxWidth: "600px", margin: "2rem auto", fontFamily: "sans-serif" }}>
      <h2>Estadísticas por Categoría</h2>
      {resumen.length === 0 ? (
        <p>No hay datos disponibles para graficar.</p>
      ) : (
        resumen.map((item) => (
          <div key={item.nombre} style={{ marginBottom: "12px" }}>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <span>{item.nombre}</span>
              <strong>{item.cantidad} productos</strong>
            </div>
            <div style={{ background: "#eee", height: "16px", borderRadius: "4px", overflow: "hidden" }}>
              <div
                style={{
                  width: `${Math.min(item.cantidad * 20, 100)}%`,
                  background: "#4f46e5",
                  height: "100%",
                }}
              />
            </div>
          </div>
        ))
      )}
    </div>
  );
}
