export default class Tienda {
  constructor(nombre, catalogo) {
    this.nombre = nombre;
    this.catalogo = catalogo;
    this.carrito = null;
    this.ventas = [];
  }

  crearCarritoSiNoExiste(CarritoClass) {
    if (!this.carrito) this.carrito = new CarritoClass();
  }

  agregarProductoAlCarritoPorId(id, cantidad, CarritoClass) {
    const prod = this.catalogo.buscarPorId(id);
    if (!prod) throw new Error('Producto no encontrado');
    this.crearCarritoSiNoExiste(CarritoClass);
    this.carrito.agregar(prod, cantidad);
  }
}
