import Tienda from './Tienda.js';

export default class TiendaOnline extends Tienda {
  constructor(nombre, catalogo) {
    super(nombre, catalogo);
  }

  calcularEnvio() {
    const subtotal = this.carrito ? this.carrito.subtotal() : 0;
    return subtotal >= 30 ? 0 : 5;
  }

  finalizarCompra(cliente) {
    const envio = this.calcularEnvio();
    const subtotal = this.carrito.subtotal();
    const descuento = this.carrito.descuentoEscalonado();
    const igv = this.carrito.igv();
    const total = subtotal - descuento + igv + envio;
    const ticket = {
      tienda: this.nombre,
      cliente: cliente ? cliente.nombre : 'Consumidor',
      subtotal,
      descuento,
      igv,
      envio,
      total,
      items: this.carrito.items()
    };
    this.ventas.push(ticket);
    if (cliente) cliente.agregarCompra(ticket);
    this.carrito.vaciar();
    return ticket;
  }
}
