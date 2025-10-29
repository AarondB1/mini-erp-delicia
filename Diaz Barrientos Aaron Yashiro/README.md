# mini-erp-delicia
Proyecto de consola Node.js modular que implementa un mini ERP para ventas.

## Cómo ejecutar
1. Instala dependencias:
   ```bash
   npm install
   ```
2. Ejecuta la aplicación:
   ```bash
   npm start
   ```
3. Interactúa por consola con el menú.

## Estructura
- domain/: clases del dominio (Producto, ItemCarrito, Carrito, Catalogo, Cliente)
- core/: Tienda y TiendaOnline
- services/: TicketService y ReporteService
- data/: semillas del catálogo
- app.js: punto de entrada (MenuController)
