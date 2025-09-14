const productos = [
  { nombre: "Carne vacuna", tipo: "frio" },
  { nombre: "Leche", tipo: "frio" },
  { nombre: "Helado", tipo: "congelado" },
  { nombre: "Pescado", tipo: "congelado" },
  { nombre: "Arroz", tipo: "seco" },
  { nombre: "Fideos", tipo: "seco" },
  { nombre: "Cloro", tipo: "toxico" },
  { nombre: "Pintura", tipo: "toxico" },
  { nombre: "Pollo fresco", tipo: "frio"},
  { nombre: "Detergente", tipo: "toxico"},
  { nombre: "Harina 0000", tipo: "seco"}

];

const input = document.getElementById("productoInput");
const btn = document.getElementById("btnRegistrar");
const mensaje = document.getElementById("mensaje");
const lista = document.getElementById("listaProductos");
const tablaCatalogo = document.querySelector("#tablaCatalogo tbody");

// ✅ Mostrar catálogo al cargar la página (solo nombres)
productos.forEach(p => {
  const fila = document.createElement("tr");
  fila.innerHTML = `<td>${p.nombre}</td>`;
  tablaCatalogo.appendChild(fila);
});

// ✅ Registrar producto
btn.addEventListener("click", () => {
  const nombreIngresado = input.value.trim();
  if (nombreIngresado === "") {
    mensaje.textContent = "⚠️ Ingrese un producto.";
    return;
  }

  const producto = productos.find(p => 
    p.nombre.toLowerCase() === nombreIngresado.toLowerCase()
  );

  if (producto) {
    mensaje.textContent = `✅ El producto "${producto.nombre}" debe ir al depósito: ${producto.tipo.toUpperCase()}`;

    // Agregar a la lista en el HTML
    const li = document.createElement("li");
    li.textContent = `${producto.nombre} → Depósito: ${producto.tipo.toUpperCase()}`;
    lista.appendChild(li);
  } else {
    mensaje.textContent = `❌ Producto "${nombreIngresado}" no está registrado.`;
  }

  input.value = "";
});

