const productos = [
  { nombre: "Leche", cantidad: 2, comprado: false },
  { nombre: "Pan", cantidad: 1, comprado: true },
  { nombre: "Manzanas", cantidad: 6, comprado: false }
];

const resumen = document.querySelector("#resumen");
const lista = document.querySelector("#lista");
const formulario = document.querySelector("#form-producto");
const campoNombre = document.querySelector("#nombre");
const campoCantidad = document.querySelector("#cantidad");
const error = document.querySelector("#error");

function pintarProductos() {
  lista.innerHTML = "";

  productos.forEach((producto) => {
    const elemento = document.createElement("li");
    elemento.textContent = `${producto.nombre} (${producto.cantidad})`;

    if (producto.comprado) {
      elemento.classList.add("comprado");
    }

    lista.appendChild(elemento);
  });

  const pendientes = productos.filter((producto) => !producto.comprado).length;
  resumen.textContent = `Pendientes: ${pendientes} de ${productos.length}`;
}

formulario.addEventListener("submit", (evento) => {
  evento.preventDefault();

  const nombre = campoNombre.value.trim();
  const cantidad = Number(campoCantidad.value);

  if (nombre === "") {
    error.textContent = "Escribe el nombre del producto.";
    return;
  }

  if (!Number.isFinite(cantidad) || cantidad <= 0) {
    error.textContent = "La cantidad debe ser un número mayor que 0.";
    return;
  }

  productos.push({ nombre, cantidad, comprado: false });
  error.textContent = "";
  pintarProductos();
  formulario.reset();
});

pintarProductos();
