import { useEffect, useState } from "react";

export default function Novedades({ onAgregarCarrito, onVerDetalle }) {
  const [novedades, setNovedades] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let activo = true;

    fetch("https://kult-studio-fullstack-production.up.railway.app/api/
productos")
      .then((res) => {
        if (!res.ok) throw new Error("Error al cargar novedades");
        return res.json();
      })
      .then((data) => {
        if (!activo) return;
        const lista = Array.isArray(data) ? data : [];
        // Toma los últimos 6 productos registrados como novedades
        const ultimos = [...lista].reverse().slice(0, 6);
        setNovedades(ultimos);
        setError("");
        setCargando(false);
      })
      .catch(() => {
        if (activo) {
          setError("No se pudieron cargar las novedades desde el servidor.");
          setCargando(false);
        }
      });

    return () => {
      activo = false;
    };
  }, []);

  return (
    <section style={{ maxWidth: "1000px", margin: "2rem auto", padding: "1.5rem", fontFamily: "sans-serif" }}>
      <div style={{ marginBottom: "1.5rem", borderBottom: "2px solid #111", paddingBottom: "0.5rem" }}>
        <h2 style={{ margin: 0 }}>Novedades &amp; Nuevos Lanzamientos</h2>
        <p style={{ color: "#555", margin: "0.3rem 0 0" }}>
          Lo más reciente agregado a nuestra tienda
        </p>
      </div>

      {error && (
        <p style={{ color: "red", background: "#ffe6e6", padding: "10px", borderRadius: "6px" }}>
          {error}
        </p>
      )}

      {cargando ? (
        <p>Cargando novedades...</p>
      ) : novedades.length === 0 ? (
        <p>Aún no hay productos nuevos registrados.</p>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
            gap: "1.2rem",
          }}
        >
          {novedades.map((prod) => (
            <article
              key={prod.id}
              style={{
                border: "1px solid #e0e0e0",
                borderRadius: "10px",
                padding: "1.2rem",
                background: "#fff",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              <div>
                <span
                  style={{
                    display: "inline-block",
                    background: "#111",
                    color: "#fff",
                    fontSize: "0.75rem",
                    padding: "3px 8px",
                    borderRadius: "4px",
                    marginBottom: "8px",
                  }}
                >
                  NUEVO
                </span>
                <h3 style={{ margin: "0 0 8px" }}>{prod.nombre}</h3>
                <p style={{ color: "#666", fontSize: "0.9rem", margin: "0 0 12px" }}>
                  {prod.descripcion || "Nuevo ingreso de temporada."}
                </p>
              </div>

              <div>
                <p style={{ fontSize: "1.1rem", fontWeight: "bold", margin: "0 0 12px" }}>
                  ${prod.precio}
                </p>
                <div style={{ display: "flex", gap: "8px" }}>
                  {onVerDetalle && (
                    <button
                      onClick={() => onVerDetalle(prod)}
                      style={{ flex: 1, padding: "8px", cursor: "pointer" }}
                    >
                      Ver detalle
                    </button>
                  )}
                  {onAgregarCarrito && (
                    <button
                      onClick={() => onAgregarCarrito(prod)}
                      style={{
                        flex: 1,
                        padding: "8px",
                        background: "#111",
                        color: "#fff",
                        border: "none",
                        borderRadius: "4px",
                        cursor: "pointer",
                      }}
                    >
                      Agregar
                    </button>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
