export function topMasCaros(catalogo, n = 3) {
  return catalogo.topMasCaros(n);
}

export function masVendidos(ventas, n = 3) {
  const contador = new Map();
  for (const v of ventas) {
    for (const it of v.items) {
      const id = it.producto.id;
      const prev = contador.get(id) || { producto: it.producto, cantidad: 0 };
      prev.cantidad += it.cantidad;
      contador.set(id, prev);
    }
  }
  return Array.from(contador.values()).sort((a,b) => b.cantidad - a.cantidad).slice(0,n);
}

export function resumenCarrito(carrito) {
  const items = carrito.items();
  const cantidadTotal = items.reduce((acc,i) => acc + i.cantidad, 0);
  const monto = carrito.subtotal();
  return { cantidadTotal, monto };
}
