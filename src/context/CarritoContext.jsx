import { createContext, useContext, useEffect, useState } from "react";

const CarritoContext = createContext(null);

export function CarritoProvider({ children }) {
  const [carrito, setCarrito] = useState(() => {
    try {
      const guardado = localStorage.getItem("carrito");
      return guardado ? JSON.parse(guardado) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("carrito", JSON.stringify(carrito));
  }, [carrito]);

  const agregar = (libro) =>
    setCarrito((prev) => {
      const existe = prev.find((i) => i.id === libro.id);
      if (existe) {
        if (existe.cantidad >= libro.stock) return prev;
        return prev.map((i) =>
          i.id === libro.id
            ? { ...i, cantidad: i.cantidad + 1, stock: libro.stock }
            : i
        );
      }
      return [...prev, { ...libro, cantidad: 1 }];
    });

  const cambiar = (id, delta) =>
    setCarrito((prev) =>
      prev.map((i) =>
        i.id === id
          ? {
              ...i,
              cantidad: Math.min(i.stock ?? Infinity, Math.max(1, i.cantidad + delta)),
            }
          : i
      )
    );

  const quitar = (id) => setCarrito((prev) => prev.filter((i) => i.id !== id));
  const vaciar = () => setCarrito([]);

  const total = carrito.reduce((s, i) => s + i.precio * i.cantidad, 0);
  const cantidad = carrito.reduce((s, i) => s + i.cantidad, 0);

  return (
    <CarritoContext.Provider
      value={{ carrito, cantidad, total, agregar, cambiar, quitar, vaciar }}
    >
      {children}
    </CarritoContext.Provider>
  );
}
// eslint-disable-next-line react-refresh/only-export-components
export function useCarrito() {
  const contexto = useContext(CarritoContext);
  if (!contexto) {
    throw new Error("useCarrito debe usarse dentro de CarritoProvider");
  }
  return contexto;
}