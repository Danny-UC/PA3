
alert("Hola Bienvenido a la tienda. Usa el carrito para comprar tus productos favoritos.");

// Array para almacenar los productos en el carrito
let carrito = [];

// Clase Producto (encapsulamiento y métodos)
class Producto {
    constructor(id, nombre, precio) {
        this.id = id;
        this.nombre = nombre;
        this.precio = precio;
    }
}

// Función para agregar productos al carrito
function agregarAlCarrito(id, nombre, precio) {
    const producto = new Producto(id, nombre, precio);
    carrito.push(producto);
    actualizarCarrito();
}

// Función para actualizar el carrito en el DOM
function actualizarCarrito() {
    const listaCarrito = document.getElementById("lista-carrito");
    const totalCarrito = document.getElementById("total-carrito");

    // Limpiar el carrito en el DOM
    listaCarrito.innerHTML = '';

    // Recorrer el array del carrito y mostrar los productos
    carrito.forEach(producto => {
        const li = document.createElement("li");
        li.textContent = `${producto.nombre} - S/${producto.precio.toFixed(2)}`;
        listaCarrito.appendChild(li);
    });

    // Calcular el total
    const total = carrito.reduce((suma, producto) => suma + producto.precio, 0);
    totalCarrito.textContent = total.toFixed(2);
}

// Evento para agregar productos al carrito
document.querySelectorAll(".agregar-carrito").forEach(boton => {
    boton.addEventListener("click", (e) => {
        const producto = e.target.parentElement;
        const id = producto.getAttribute("data-id");
        const nombre = producto.querySelector("h3").textContent;
        const precio = parseFloat(producto.querySelector("p").textContent.replace("Precio: S/", ""));

        agregarAlCarrito(id, nombre, precio);
    });
});

// Evento para vaciar el carrito
document.getElementById("vaciar-carrito").addEventListener("click", () => {
    carrito = [];
    actualizarCarrito();
});

// Evento de teclado: si se presiona "Escape", vaciar el carrito
document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
        carrito = [];
        actualizarCarrito();
        alert("Carrito vaciado con la tecla Escape");
    }
});




