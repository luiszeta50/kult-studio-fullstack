import { useState, useEffect } from "react";
import Index from "./assets/componentes/index.jsx";
import Coleccion from "./assets/componentes/coleccion.jsx";
import Categoria from "./assets/componentes/categoria.jsx";
import Novedades from "./assets/componentes/novedades.jsx";
import FichaDeProductos from "./assets/componentes/fichadeproductos.jsx";
import Editorial from "./assets/componentes/editorial.jsx";
import Graficas from "./assets/componentes/graficas.jsx";
import Registro from "./assets/componentes/regristro.jsx";
import RecuperarContrasena from "./assets/componentes/recuperarcontraseña.jsx";
import CarritoYCheckout from "./assets/componentes/CarritoyCheckout.jsx";
import Mantenimiento from "./assets/componentes/mantenimiento.jsx";

export default function App() {
  const [vista, setVista] = useState("inicio");
  const [productoSeleccionado, setProductoSeleccionado] = useState(null);

  // Persiste el carrito aunque se recargue la página
  const [carrito, setCarrito] = useState(() => {
    const guardado = localStorage.getItem("kult_carrito");
    return guardado ? JSON.parse(guardado) : [];
  });

  useEffect(() => {
    localStorage.setItem("kult_carrito", JSON.stringify(carrito));
  }, [carrito]);

  const handleAgregarCarrito = (producto) => {
    setCarrito((prev) => [...prev, producto]);
  };

  const handleVerDetalle = (producto) => {
    setProductoSeleccionado(producto);
    setVista("ficha");
  };

  const navBtnStyle = (nombreVista) => ({
    background: vista === nombreVista ? "#fff" : "transparent",
    color: vista === nombreVista ? "#000" : "#fff",
    border: "1px solid #444",
    padding: "6px 12px",
    borderRadius: "4px",
    cursor: "pointer",
    fontSize: "13px",
  });

  return (
    <div>
      {/* Barra de navegación KULT STUDIO */}
      <header
        style={{
          backgroundColor: "#000",
          color: "#fff",
          padding: "14px 20px",
          display: "flex",
          alignItems: "center",
          gap: "8px",
          flexWrap: "wrap",
        }}
      >
        <strong
          onClick={() => setVista("inicio")}
          style={{ marginRight: "14px", letterSpacing: "2px", cursor: "pointer", fontSize: "18px" }}
        >
          KULT STUDIO
        </strong>
        <button style={navBtnStyle("inicio")} onClick={() => setVista("inicio")}>Inicio</button>
        <button style={navBtnStyle("coleccion")} onClick={() => setVista("coleccion")}>Tienda / Catálogo</button>
        <button style={navBtnStyle("categoria")} onClick={() => setVista("categoria")}>Categorías</button>
        <button style={navBtnStyle("novedades")} onClick={() => setVista("novedades")}>Novedades</button>
        <button style={navBtnStyle("editorial")} onClick={() => setVista("editorial")}>Editorial</button>
        <button style={navBtnStyle("graficas")} onClick={() => setVista("graficas")}>Gráficas</button>
        <button style={navBtnStyle("registro")} onClick={() => setVista("registro")}>Registro / Login</button>
        <button style={navBtnStyle("recuperar")} onClick={() => setVista("recuperar")}>Recuperar Clave</button>
        <button style={navBtnStyle("carrito")} onClick={() => setVista("carrito")}>
          Carrito ({carrito.length})
        </button>
        <button style={navBtnStyle("mantenimiento")} onClick={() => setVista("mantenimiento")}>
          Admin (CRUD)
        </button>
      </header>

      {/* Renderizado de vistas */}
      <main style={{ padding: "20px" }}>
        {vista === "inicio" && <Index onNavegar={setVista} />}
        {vista === "coleccion" && (
          <Coleccion
            onAgregarCarrito={handleAgregarCarrito}
            onVerDetalle={handleVerDetalle}
          />
        )}
        {vista === "categoria" && <Categoria />}
        {vista === "novedades" && (
          <Novedades
            onAgregarCarrito={handleAgregarCarrito}
            onVerDetalle={handleVerDetalle}
          />
        )}
        {vista === "ficha" && (
          <FichaDeProductos
            producto={productoSeleccionado}
            onAgregarCarrito={handleAgregarCarrito}
            onVolver={() => setVista("coleccion")}
          />
        )}
        {vista === "editorial" && <Editorial />}
        {vista === "graficas" && <Graficas />}
        {vista === "registro" && <Registro />}
        {vista === "recuperar" && <RecuperarContrasena />}
        {vista === "carrito" && (
          <CarritoYCheckout carrito={carrito} setCarrito={setCarrito} />
        )}
        {vista === "mantenimiento" && <Mantenimiento />}
      </main>
    </div>
  );
}
