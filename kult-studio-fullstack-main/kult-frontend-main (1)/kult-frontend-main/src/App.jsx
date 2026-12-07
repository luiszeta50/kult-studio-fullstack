import { useState } from "react";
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
  const [vista, setVista] = useState("coleccion");
  const [carrito, setCarrito] = useState([]);
  const [productoSeleccionado, setProductoSeleccionado] = useState(null);

  const handleAgregarCarrito = (producto) => {
    setCarrito((prev) => [...prev, producto]);
  };

  const handleVerDetalle = (producto) => {
    setProductoSeleccionado(producto);
    setVista("ficha");
  };

  return (
    <div>
      {/* Barra de navegación negra KULT STUDIO con todas las vistas */}
      <header
        style={{
          backgroundColor: "#000",
          color: "#fff",
          padding: "12px 20px",
          display: "flex",
          alignItems: "center",
          gap: "8px",
          flexWrap: "wrap",
        }}
      >
        <strong
          onClick={() => setVista("inicio")}
          style={{ marginRight: "12px", letterSpacing: "1px", cursor: "pointer" }}
        >
          KULT STUDIO
        </strong>
        <button onClick={() => setVista("inicio")}>Inicio</button>
        <button onClick={() => setVista("coleccion")}>Tienda / Catálogo</button>
        <button onClick={() => setVista("categoria")}>Categorías</button>
        <button onClick={() => setVista("novedades")}>Novedades</button>
        <button onClick={() => setVista("ficha")}>Ficha Producto</button>
        <button onClick={() => setVista("editorial")}>Editorial</button>
        <button onClick={() => setVista("graficas")}>Gráficas</button>
        <button onClick={() => setVista("registro")}>Registro Usuario</button>
        <button onClick={() => setVista("recuperar")}>Recuperar Clave</button>
        <button onClick={() => setVista("carrito")}>
          Carrito ({carrito.length})
        </button>
        <button onClick={() => setVista("mantenimiento")}>
          Admin Productos (CRUD)
        </button>
      </header>

      {/* Renderizado de cada componente */}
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
