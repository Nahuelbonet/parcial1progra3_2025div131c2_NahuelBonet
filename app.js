/* ------------------------ Ejercicio 1 ------------------------
Crea un array de objetos con 13 frutas. Cada objeto debe tener las siguientes claves:
• id
• nombre
• precio
• ruta de la imagen (correspondiente a la carpeta img).
---------------------------------------------------------------- */
const productos = [
  // Cada objeto representa una fruta con sus propiedades
  { id: 1,  nombre: 'Arandano',         precio: 5000, imagen: 'img/arandano.jpg' },
  { id: 2,  nombre: 'Banana',           precio: 1000, imagen: 'img/banana.jpg' },
  { id: 3,  nombre: 'Frambuesa',        precio: 4000, imagen: 'img/frambuesa.png' },
  { id: 4,  nombre: 'Frutilla',         precio: 3000, imagen: 'img/frutilla.jpg' },
  { id: 5,  nombre: 'Kiwi',             precio: 2000, imagen: 'img/kiwi.jpg' },
  { id: 6,  nombre: 'Mandarina',        precio: 800,  imagen: 'img/mandarina.jpg' },
  { id: 7,  nombre: 'Manzana',          precio: 1500, imagen: 'img/manzana.jpg' },
  { id: 8,  nombre: 'Naranja',          precio: 9000, imagen: 'img/naranja.jpg' },
  { id: 9,  nombre: 'Pera',             precio: 2500, imagen: 'img/pera.jpg' },
  { id:10,  nombre: 'Anana',            precio: 3000, imagen: 'img/anana.jpg' },
  { id:11,  nombre: 'Pomelo-amarillo',  precio: 2000, imagen: 'img/pomelo-amarillo.jpg' },
  { id:12,  nombre: 'Pomelo-rojo',      precio: 2000, imagen: 'img/pomelo-rojo.jpg' },
];

/* ---------------- Variables de estado global ---------------
Declaro variables que se usarán en varias funciones:
- carrito: array con los productos seleccionados.
- productosVisibles: copia del array productos para poder aplicar filtros u ordenamientos sin modificar el original.
---------------------------------------------------------------- */
let carrito = [];        // Estructura: [{id, nombre, precio, cantidad}]
let productosVisibles = [...productos]; // Se usa para pintar y ordenar en pantalla

/* --------------- Utilidades: localStorage -------------------
Guardamos y cargamos el carrito usando localStorage, para que la
información persista aunque se recargue la página.
---------------------------------------------------------------- */
const LS_KEY = 'carrito_fruteria'; // Clave única para identificar el carrito en localStorage

// Guarda el carrito actual en localStorage convirtiéndolo a JSON
function guardarCarrito() {
  localStorage.setItem(LS_KEY, JSON.stringify(carrito));
}

// Carga el carrito desde localStorage y lo transforma de JSON a objeto JS
function cargarCarrito() {
  const data = localStorage.getItem(LS_KEY);
  carrito = data ? JSON.parse(data) : []; // Si no existe, inicializa como array vacío
}

/* ------------------------ Ejercicio 2 ------------------------
Función imprimirDatosAlumno():
- Crea un objeto alumno con dni, nombre y apellido.
- Muestra en consola un mensaje usando backticks (template strings).
- Inserta el nombre del alumno en el <nav> del HTML.
---------------------------------------------------------------- */
function imprimirDatosAlumno() {
  const alumno = { dni: '40.007.804', nombre: 'Nahuel', apellido: 'Bonet' };
  console.log(`Alumno: ${alumno.apellido}, ${alumno.nombre} — DNI: ${alumno.dni}`);
  const alumnoNombre = document.getElementById('alumnoNombre');
  alumnoNombre.textContent = `${alumno.nombre}`; // Muestra el nombre en el nav
}

/* ------------------------ Ejercicio 3 ------------------------
Función para imprimir en pantalla las frutas como tarjetas.
Cada producto se renderiza con la estructura pedida.
---------------------------------------------------------------- */
function pintarProductos(lista) {
  const grid = document.getElementById('gridProductos'); // Contenedor de productos
  grid.innerHTML = ''; // Limpia el contenido anterior
  const frag = document.createDocumentFragment(); // Usamos fragmento para optimizar performance

  // Recorremos la lista de productos a pintar
  lista.forEach(prod => {
    const card = document.createElement('div'); // Contenedor individual
    card.className = 'card-producto';

    // Imagen de la fruta
    const img = document.createElement('img');
    img.src = prod.imagen;
    img.alt = prod.nombre;

    // Nombre de la fruta
    const h3 = document.createElement('h3');
    h3.textContent = prod.nombre;

    // Precio
    const p = document.createElement('p');
    p.textContent = `$${prod.precio}`;

    // Botón para agregar al carrito
    const btn = document.createElement('button');
    btn.textContent = 'Agregar a carrito';
    btn.addEventListener('click', () => agregarAlCarrito(prod.id));

    // Agrego todos los elementos dentro de la tarjeta
    card.append(img, h3, p, btn);
    frag.appendChild(card);
  });

  grid.appendChild(frag); // Inserto todas las tarjetas juntas en el DOM
}

/* ------------------------ Ejercicio 4 ------------------------
Filtro de productos: al escribir en el input se muestran solo
los productos que coinciden con el texto.
---------------------------------------------------------------- */
function configurarFiltro() {
  const input = document.getElementById('filtro');
  input.addEventListener('input', () => {
    const q = input.value.trim().toLowerCase(); // Texto en minúsculas
    // Filtro los productos que contengan la palabra
    productosVisibles = productos.filter(p => p.nombre.toLowerCase().includes(q));
    pintarProductos(productosVisibles); // Repinto la grilla
  });
}

/* ------------------------ Ejercicio 5 ------------------------
Carrito:
1. agregarAlCarrito() añade productos.
2. mostrarCarrito() los pinta en pantalla.
3. eliminarProducto() borra unidades o productos.
---------------------------------------------------------------- */
function agregarAlCarrito(id) {
  const prod = productos.find(p => p.id === id); // Busco el producto por id
  if (!prod) return;
  const item = carrito.find(i => i.id === id); // Veo si ya estaba en el carrito
  if (item) item.cantidad += 1; // Si ya estaba, incremento la cantidad
  else carrito.push({ ...prod, cantidad: 1 }); // Si no estaba, lo agrego con cantidad 1
  console.log('Carrito:', carrito); // Muestro en consola el estado
  guardarCarrito(); // Lo guardo en localStorage
  mostrarCarrito(); // Refresco en pantalla
}

function eliminarProducto(id) {
  const idx = carrito.findIndex(i => i.id === id); // Busco el índice del producto
  if (idx === -1) return;
  if (carrito[idx].cantidad > 1) carrito[idx].cantidad -= 1; // Si hay más de una unidad, resto una
  else carrito.splice(idx, 1); // Si había solo una, elimino el producto
  guardarCarrito();
  mostrarCarrito();
}

function mostrarCarrito() {
  const ul = document.getElementById('listaCarrito');
  ul.innerHTML = ''; // Limpio la lista

  const frag = document.createDocumentFragment();
  carrito.forEach(item => {
    const li = document.createElement('li');
    li.className = 'bloque-item';

    const p = document.createElement('p');
    p.className = 'nombre-item';
    // Muestro nombre, precio unitario y cantidad
    p.textContent = `${item.nombre} - $${item.precio} x ${item.cantidad}`;

    const btn = document.createElement('button');
    btn.className = 'boton-eliminar';
    btn.textContent = 'Eliminar';
    btn.addEventListener('click', () => eliminarProducto(item.id));

    li.append(p, btn);
    frag.appendChild(li);
  });
  ul.appendChild(frag);

  actualizarContadoresYTotal(); // Actualiza el total y la cantidad
}

/* ------------------------ Ejercicio 6 ------------------------
• Almacena los productos del carrito en localStorage .
• Los productos en el localStorage deben estar además con los últimos cambios de carrito y los productos que se hayan
eliminado del carrito
• Si existen productos previamente en el localStorage, deben poder verse cuando se cargue la pagina
----------------------------------------------------------------
La persistencia en localStorage ya está implementada en las
funciones guardarCarrito() y cargarCarrito().
---------------------------------------------------------------- */

/* ------------------------ Ejercicio 7 ------------------------
Función que utilizo para actualizar:
- Cantidad total de productos en el header.
- Precio total del carrito abajo a la derecha.
- Si no hay productos, limpia la lista.
---------------------------------------------------------------- */
function actualizarContadoresYTotal() {
  const totalItems = carrito.reduce((acc, it) => acc + it.cantidad, 0);
  const totalPrecio = carrito.reduce((acc, it) => acc + it.precio * it.cantidad, 0);

  const badge = document.getElementById('carritoBadge');
  badge.textContent = `Carrito: ${totalItems} ${totalItems === 1 ? 'producto' : 'productos'}`;

  const totalEl = document.getElementById('totalCarrito');
  totalEl.textContent = `Total: $${totalPrecio}`;

  if (totalItems === 0) {
    document.getElementById('listaCarrito').innerHTML = '';
  }
}

/* ------------------------ Ejercicio 8 ------------------------
Dos botones permiten ordenar productos:
- Por nombre (alfabético).
- Por precio (menor a mayor).
---------------------------------------------------------------- */
function configurarOrdenamiento() {
  document.getElementById('ordenNombre').addEventListener('click', () => {
    productosVisibles.sort((a, b) => a.nombre.localeCompare(b.nombre));
    pintarProductos(productosVisibles);
  });
  document.getElementById('ordenPrecio').addEventListener('click', () => {
    productosVisibles.sort((a, b) => a.precio - b.precio);
    pintarProductos(productosVisibles);
  });
}

/* ------------------------ Ejercicio 9 ------------------------
Vaciar el carrito: elimina todos los productos, limpia localStorage
y refresca la vista.
---------------------------------------------------------------- */
function configurarVaciarCarrito() {
  document.getElementById('vaciarCarrito').addEventListener('click', () => {
    carrito = [];
    guardarCarrito();
    mostrarCarrito();
  });
}

/* ------------------------ INIT -------------------------------
Función principal que inicializa la aplicación:
- Carga carrito previo de localStorage.
- Imprime datos del alumno.
- Renderiza productos.
- Configura filtro, ordenamiento y botón de vaciar.
- Muestra carrito con contadores y totales.
---------------------------------------------------------------- */
function init() {
  cargarCarrito();                 // Traer carrito previo
  imprimirDatosAlumno();           // Mostrar datos del alumno
  productosVisibles = [...productos]; // Copio productos originales
  pintarProductos(productosVisibles); // Pinto la grilla
  configurarFiltro();              // Activo el buscador
  configurarOrdenamiento();        // Activo los botones de orden
  configurarVaciarCarrito();       // Activo el botón vaciar carrito
  mostrarCarrito();                // Pinto carrito y actualizo totales
}

// Punto de entrada: cuando el DOM está listo se ejecuta init()
document.addEventListener('DOMContentLoaded', init);
