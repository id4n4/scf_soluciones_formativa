// cSpell:disable
// MARK: pregunta 1
const buscador = document.getElementById("buscador");
const filtroCategoria = document.getElementById("filtro-categoria");
const contador = document.getElementById("contador");
const listaProductos = document.getElementById("lista-productos");
const formProducto = document.getElementById("form-producto");
const inputNombre = document.getElementById("nombre");
const inputCategoria = document.getElementById("categoria");
const inputPrecio = document.getElementById("precio");
const errores = document.getElementById("errores");

let productos =
  JSON.parse(localStorage.getItem("productos")) || productosIniciales;

const pintarProductos = (lista) => {
  listaProductos.innerHTML = "";
  if (lista.length === 0) {
    const mensajeVacio = document.createElement("span");
    mensajeVacio.textContent =
      "No hay productos que coincidan con la búsqueda.";
    mensajeVacio.classList.add("vacio");
    listaProductos.appendChild(mensajeVacio);
    return;
  }
  for (let producto of lista) {
    const tarjeta = document.createElement("article");
    tarjeta.classList.add("tarjeta");

    const nombreT = document.createElement("h3");
    nombreT.textContent = producto.nombre;

    const categoriaT = document.createElement("span");
    categoriaT.textContent = producto.categoria;
    categoriaT.classList.add("categoria");

    const precioT = document.createElement("p");
    precioT.textContent = formatoPrecio(producto.precio);
    precioT.classList.add("precio");

    const btnBorrar = document.createElement("button");
    btnBorrar.classList.add("borrar");
    btnBorrar.textContent = "X";
    btnBorrar.addEventListener("click", () => {
      borrarTarjeta(producto.id);
    });

    tarjeta.append(nombreT, categoriaT, precioT);
    listaProductos.appendChild(tarjeta);
  }

  localStorage.setItem("productos", JSON.stringify(lista));
};

const formatoPrecio = (precio) => {
  return `${String(precio.toFixed(2)).replace(".", ",")} €`;
};

pintarProductos(productosIniciales);

// MARK: Pregunta 2
const aplicarFiltros = () => {
  const nombre = buscador.value.trim().toLowerCase();
  const categoria = filtroCategoria.value;
  const prodFiltrados = productos.filter((prod) => {
    const matchesCategoria =
      categoria === "Todas" || prod.categoria === categoria;
    const matchesNombre = prod.nombre.toLowerCase().includes(nombre);
    return matchesCategoria && matchesNombre;
  });
  pintarProductos(prodFiltrados);
  pintarContador(prodFiltrados);
};

const pintarContador = (lista) => {
  contador.textContent = `Mostrando ${lista.length} de ${productos.length} productos`;
};

pintarContador(productos);

buscador.addEventListener("input", () => {
  aplicarFiltros();
});

filtroCategoria.addEventListener("change", () => {
  aplicarFiltros();
});

// MARK: Pregunta 3
const agregarProducto = (e) => {
  e.preventDefault();
  const nombre = inputNombre.value.trim();
  const categoria = inputCategoria.value;
  const precio = Number(inputPrecio.value.trim().replace(",", "."));
  const errors = [];

  if (!nombre) errors.push("El nombre es obligatorio");
  if (!categoria) errors.push("Elige una categoría");
  if (!Number.isFinite(precio) || precio <= 0) {
    errors.push("El precio debe ser un número mayor que 0.");
  }

  errores.replaceChildren(
    ...errors.map((mensaje) => {
      const error = document.createElement("p");
      error.textContent = mensaje;
      return error;
    }),
  );

  if (errors.length > 0) return;

  const id = Math.max(0, ...productos.map((prod) => prod.id)) + 1;
  productos.push({ id, nombre, categoria, precio });
  formProducto.reset();
  aplicarFiltros();
};

formProducto.addEventListener("submit", agregarProducto);

// MARK: Pregunta 4
const borrarTarjeta = (id) => {
  productos = productos.filter((prod) => prod.id !== id);
  aplicarFiltros();
};
