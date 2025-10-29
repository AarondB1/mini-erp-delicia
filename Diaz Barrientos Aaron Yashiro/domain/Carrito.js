import ItemCarrito from './ItemCarrito.js';

export default class Carrito {
  #items = [];

  constructor() {
    this.#items = [];
  }

  agregar(producto, cantidad) {
    const id = Number(producto.id);
    const existente = this.#items.find(i => i.producto.id === id);
    if (existente) {
      existente.cantidad = Number(existente.cantidad) + Number(cantidad);
    } else {
      const it = new ItemCarrito(producto, cantidad);
      this.#items.push(it);
    }
  }

  eliminarPorId(id) {
    this.#items = this.#items.filter(i => i.producto.id !== Number(id));
  }

  vaciar() {
    this.#items = [];
  }

  items() {
    // devolver copia
    return this.#items.map(i => ({ producto: i.producto, cantidad: i.cantidad }));
  }

  subtotal() {
    return this.#items.reduce((acc, i) => acc + i.producto.precio * i.cantidad, 0);
  }

  descuentoEscalonado() {
    const s = this.subtotal();
    let pct = 0;
    if (s >= 100) pct = 0.15;
    else if (s >= 50) pct = 0.10;
    else if (s >= 20) pct = 0.05;
    return s * pct;
  }

  igv() {
    const afterDiscount = this.subtotal() - this.descuentoEscalonado();
    return afterDiscount * 0.18;
  }

  total() {
    return this.subtotal() - this.descuentoEscalonado() + this.igv();
  }
}
