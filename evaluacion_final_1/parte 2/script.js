const libros = [
  { titulo: "Don Quijote", autor: "Cervantes", prestado: false },
  { titulo: "La Regenta", autor: "Clarín", prestado: true },
  { titulo: "Niebla", autor: "Unamuno", prestado: false },
]

const lista = document.querySelector("#lista-libros")
const contador = document.querySelector("#contador")
const form = document.querySelector("#form-libro")
const error = document.querySelector("#error")

function pintarLibros() {
  lista.innerHTML = ""
  libros.forEach((libro) => {
    const li = document.createElement("li")
    li.textContent = `${libro.titulo} - ${libro.autor}`
    if (libro.prestado) {
      li.classList.add("comprado")
    }
    lista.appendChild(li)
  })
  const disponibles = libros.filter((producto) => !producto.prestado).length
  contador.textContent = `Disponibles: ${disponibles} de ${libros.length}`
}

pintarLibros()

form.addEventListener("submit", (e) => {
  e.preventDefault()
  const titulo = document.getElementById("titulo")?.value.trim()
  const autor = document.getElementById("autor")?.value.trim()
  if (titulo === "" || autor === "") {
    error.textContent = "Rellena el título y el autor."
    return
  }
  libros.push({ titulo: titulo, autor: autor, prestado: false })
  error.textContent = ""
  pintarLibros()
  form.reset()
})
