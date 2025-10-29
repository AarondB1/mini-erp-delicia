export default class Cliente {
  constructor(nombre) {
    this.nombre = nombre;
    this.historial = [];
  }

  agregarCompra(ticket) {
    this.historial.push(ticket);
  }

  totalGastado() {
    return this.historial.reduce((acc, t) => acc + (t.total || 0), 0);
  }
}
