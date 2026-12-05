export default function Index({ onNavegar }) {
  return (
    <div style={{ textAlign: "center", padding: "3rem 1rem", fontFamily: "sans-serif" }}>
      <h1>Bienvenido a Kult Tienda</h1>
      <p>Explora nuestra colección o administra tu inventario desde un solo lugar.</p>
      {onNavegar && (
        <div style={{ display: "flex", justifyContent: "center", gap: "1rem", marginTop: "1.5rem" }}>
          <button onClick={() => onNavegar("coleccion")}>Ver Colección</button>
          <button onClick={() => onNavegar("mantenimiento")}>Administrar Tienda</button>
        </div>
      )}
    </div>
  );
}
