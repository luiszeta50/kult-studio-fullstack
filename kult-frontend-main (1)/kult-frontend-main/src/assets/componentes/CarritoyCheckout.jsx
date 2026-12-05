import { useState } from "react";

export default function CarritoyCheckout({ carrito = [], onEliminarItem, onVaciarCarrito }) {
  const [cliente, setCliente] = useState("");
  const [mensaje, setMensaje] = useState("");

  const total = carrito.reduce((acc, item) => acc + item.precio * item.cantidad, 0);

  const handleCheckout = async (e) => {
    e.preventDefault();
    if (carrito.length === 0) return;

    try {
      const res = await fetch("http://localhost:8080/api/pedidos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ cliente, total, items: carrito }),
      });
      if (!res.ok) throw new Error();
      setMensaje("¡Pedido registrado con éxito!");
      setCliente("");
      if (onVaciarCarrito) onVaciarCarrito();
    } catch {
      setMensaje("Pedido procesado localmente (verifica el endpoint /api/pedidos en Spring Boot).");
    }
  };

  return (
    <aside style={{ maxWidth: "500px", margin: "2rem auto", padding: "1.5rem", border: "1px solid #ccc", borderRadius: "8px", fontFamily: "sans-serif" }}>
      <h2>Carrito y Checkout</h2>
      {mensaje && <p style={{ color: "green" }}>{mensaje}</p>}

      {carrito.length === 0 ? (
        <p>Tu carrito está vacío.</p>
      ) : (
        <>
          <ul>
            {carrito.map((item) => (
              <li key={item.id} style={{ marginBottom: "8px" }}>
                {item.nombre} (x{item.cantidad}) - ${item.precio * item.cantidad}{" "}
                {onEliminarItem && (
                  <button onClick={() => onEliminarItem(item.id)}>Quitar</button>
                )}
              </li>
            ))}
          </ul>
          <h3>Total: ${total.toFixed(2)}</h3>

          <form onSubmit={handleCheckout} style={{ display: "grid", gap: "10px" }}>
            <input
              type="text"
              placeholder="Nombre del cliente"
              value={cliente}
              onChange={(e) => setCliente(e.target.value)}
              required
            />
            <button type="submit" style={{ padding: "10px", cursor: "pointer" }}>
              Finalizar Compra
            </button>
          </form>
        </>
      )}
    </aside>
  );
}
