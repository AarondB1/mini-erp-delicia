import chalk from 'chalk';

export function renderTicket(tienda, clienteNombre, carritoLike, envio = 0) {
  const lines = [];
  lines.push(chalk.bold('RESUMEN DE COMPRA'));
  lines.push('-------------------------');
  lines.push('Producto               Cant   Precio  Subtotal');
  for (const it of carritoLike.items()) {
    const nombre = it.producto.nombre.padEnd(22);
    const cant = String(it.cantidad).padStart(4);
    const precio = it.producto.precio.toFixed(2).padStart(7);
    const sub = (it.producto.precio * it.cantidad).toFixed(2).padStart(8);
    lines.push(`${nombre}${cant}${precio}${sub}`);
  }
  lines.push('-------------------------');
  const subtotal = carritoLike.subtotal();
  const descuento = carritoLike.descuentoEscalonado();
  const igv = carritoLike.igv();
  lines.push(`Subtotal: S/${subtotal.toFixed(2)}`);
  lines.push(`Descuento: S/${descuento.toFixed(2)}`);
  lines.push(`IGV (18%): S/${igv.toFixed(2)}`);
  if (envio) lines.push(`Envío: S/${envio.toFixed(2)}`);
  lines.push(chalk.yellow.bold(`TOTAL FINAL: S/${(subtotal - descuento + igv + envio).toFixed(2)}`));
  lines.push('');
  lines.push('¡Gracias por su compra!');
  return lines.join('\n');
}
