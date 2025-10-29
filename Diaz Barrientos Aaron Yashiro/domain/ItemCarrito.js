export default class ItemCarrito {
  constructor(producto, cantidad) {
    this.producto = producto;
    this.cantidad = Number(cantidad);
    if (!Number.isFinite(this.cantidad) || this.cantidad < 1) {
      throw new Error('Cantidad debe ser número >= 1');
    }
  }

  subtotal() {
    return this.producto.precio * this.cantidad;
  }
}
