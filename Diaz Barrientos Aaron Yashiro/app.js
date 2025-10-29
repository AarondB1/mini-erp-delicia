import promptSync from 'prompt-sync';
import chalk from 'chalk';
import Catalogo from './domain/Catalogo.js';
import Carrito from './domain/Carrito.js';
import Cliente from './domain/Cliente.js';
import TiendaOnline from './core/TiendaOnline.js';
import { productosSemilla } from './data/productos.js';
import { renderTicket } from './services/TicketService.js';
import { topMasCaros, masVendidos, resumenCarrito } from './services/ReporteService.js';

const prompt = promptSync({ sigint: true });

const catalogo = new Catalogo(productosSemilla);
const tienda = new TiendaOnline('Delicia', catalogo);

actionLoop: while (true) {
  console.log('\n' + chalk.inverse(' MINI ERP - DELICIA '));
  console.log('1. Registrar venta (agregar al carrito)');
  console.log('2. Listar productos');
  console.log('3. Buscar producto por nombre');
  console.log('4. Ver carrito');
  console.log('5. Calcular total');
  console.log('6. Generar ticket (finalizar compra)');
  console.log('7. Reportes');
  console.log('8. Salir');

  const opt = prompt('Seleccione opción: ').trim();
  if (!opt) { console.log(chalk.red('Opción no válida, por favor intente nuevamente.')); continue; }

  switch(opt) {
    case '1': {
      const idOrName = prompt('ID o nombre del producto: ').trim();
      const cantidadStr = prompt('Cantidad: ').trim();
      const cantidad = Number(cantidadStr);
      if (!Number.isFinite(cantidad) || cantidad <= 0) { console.log(chalk.red('Cantidad no válida.')); break; }
      let producto = null;
      if (/^\d+$/.test(idOrName)) producto = catalogo.buscarPorId(Number(idOrName));
      else producto = catalogo.buscarPorNombre(idOrName) || (catalogo.buscarPorNombreParcial(idOrName)[0] || null);
      if (!producto) { console.log(chalk.red('Producto no encontrado.')); break; }
      if (!tienda.carrito) tienda.carrito = new Carrito();
      tienda.carrito.agregar(producto, cantidad);
      console.log(chalk.green('Producto agregado al carrito.'));
      break;
    }
    case '2': {
      console.log(chalk.bold('\nCATÁLOGO DE PRODUCTOS'));
      console.log('ID  Nombre               Precio   Categoría');
      for (const p of catalogo.listar()) {
        console.log(`${String(p.id).padEnd(3)} ${p.nombre.padEnd(18)} S/${p.precio.toFixed(2).padEnd(7)} ${p.categoria}`);
      }
      break;
    }
    case '3': {
      const q = prompt('Nombre a buscar: ').trim();
      if (!q) { console.log(chalk.red('Nombre vacío.')); break; }
      const res = catalogo.buscarPorNombre(q);
      if (res) {
        console.log(chalk.green(`Encontrado: ${res.nombre} - S/${res.precio.toFixed(2)} - ${res.categoria}`));
      } else {
        const parc = catalogo.buscarPorNombreParcial(q);
        if (parc.length) {
          console.log(chalk.yellow('Coincidencias parciales:'));
          parc.forEach(p => console.log(`${p.nombre} - S/${p.precio.toFixed(2)} - ${p.categoria}`));
        } else {
          console.log(chalk.red('Producto no encontrado.'));
        }
      }
      break;
    }
    case '4': {
      if (!tienda.carrito || tienda.carrito.items().length === 0) { console.log(chalk.red('Carrito vacío.')); break; }
      console.log('Producto           Cant Precio Subtotal');
      for (const it of tienda.carrito.items()) {
        console.log(`${it.producto.nombre.padEnd(18)} ${String(it.cantidad).padStart(4)} S/${it.producto.precio.toFixed(2).padStart(6)} S/${(it.producto.precio*it.cantidad).toFixed(2)}`);
      }
      break;
    }
    case '5': {
      if (!tienda.carrito) { console.log(chalk.red('Carrito vacío.')); break; }
      const subtotal = tienda.carrito.subtotal();
      const descuento = tienda.carrito.descuentoEscalonado();
      const igv = tienda.carrito.igv();
      console.log(`Subtotal: S/${subtotal.toFixed(2)}`);
      console.log(`Descuento: S/${descuento.toFixed(2)}`);
      console.log(`IGV (18%): S/${igv.toFixed(2)}`);
      console.log(chalk.yellow(`TOTAL: S/${(subtotal - descuento + igv).toFixed(2)}`));
      break;
    }
    case '6': {
      if (!tienda.carrito || tienda.carrito.items().length === 0) { console.log(chalk.red('Carrito vacío.')); break; }
      const nombre = prompt('Nombre del cliente (enter para anónimo): ').trim();
      const cliente = nombre ? new Cliente(nombre) : null;
      const ticket = tienda.finalizarCompra(cliente);
      const texto = renderTicket(tienda.nombre, cliente ? cliente.nombre : 'Consumidor', {
        items: ticket.items,
        items: () => ticket.items,
        subtotal: () => ticket.subtotal || ticket.items.reduce((a,i)=> a + i.producto.precio*i.cantidad,0),
        descuentoEscalonado: () => ticket.descuento || 0,
        igv: () => ticket.igv || 0,
        total: () => ticket.total || 0
      }, ticket.envio || 0);
      console.log('\n' + texto);
      break;
    }
    case '7': {
      console.log('\nREPORTES');
      console.log('1. Top 3 más caros');
      console.log('2. Más vendidos (sesión)');
      console.log('3. Resumen del carrito actual');
      const r = prompt('Seleccione: ').trim();
      if (r === '1') {
        const top = topMasCaros(catalogo, 3);
        console.log('Top 3 productos más caros:');
        top.forEach(p => console.log(`${p.nombre} - S/${p.precio.toFixed(2)}`));
      } else if (r === '2') {
        const mv = masVendidos(tienda.ventas, 3);
        console.log('Más vendidos:');
        mv.forEach(x => console.log(`${x.producto.nombre} - Cant: ${x.cantidad}`));
      } else if (r === '3') {
        if (!tienda.carrito) { console.log(chalk.red('Carrito vacío.')); break; }
        const res = resumenCarrito(tienda.carrito);
        console.log(`Items totales: ${res.cantidadTotal}, Monto acumulado S/${res.monto.toFixed(2)}`);
      } else console.log(chalk.red('Opción de reporte no válida.'));
      break;
    }
    case '8': {
      console.log(chalk.blue('Saliendo...')); break actionLoop;
    }
    default: {
      console.log(chalk.red('Opción no válida, por favor intente nuevamente.'));
      break;
    }
  }
}

console.log('Programa terminado.');
