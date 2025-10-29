export default class Catalogo {
  constructor(prodArray = []) {
    this.map = new Map();
    prodArray.forEach(p => this.map.set(Number(p.id), p));
  }

  listar() {
    return Array.from(this.map.values());
  }

  buscarPorId(id) {
    return this.map.get(Number(id)) || null;
  }

  buscarPorNombre(nombre) {
    const q = (nombre || '').toLowerCase();
    for (const p of this.map.values()) {
      if (p.nombre.toLowerCase() === q) return p;
    }
    return null;
  }

  buscarPorNombreParcial(nombre) {
    const q = (nombre || '').toLowerCase();
    return Array.from(this.map.values()).filter(p => p.nombre.toLowerCase().includes(q));
  }

  topMasCaros(n = 3) {
    return this.listar().sort((a,b) => b.precio - a.precio).slice(0, n);
  }
}
