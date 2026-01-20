

const productos = [
    {
        id: 1,
        nombre: "Camiseta Gym",
        precio: 25,
        img: "./media/ropa/camisa.jpg"
    },
    {
        id: 2,
        nombre: "Pantalón Deportivo",
        precio: 40,
        img: "./media/ropa/pantalon.jpg"
    },
    {
        id: 3,
        nombre: "Gorra Fitness",
        precio: 15,
        img: "./media/ropa/gorra.jpg"
    }
];

const contenedor = document.getElementById("productos");

productos.forEach(producto => {
    const card = document.createElement("div");
    card.classList.add("card");

    card.innerHTML = `
        <img src="${producto.img}" alt="${producto.nombre}">
        <div class="content">
            <h3>${producto.nombre}</h3>
            <p>$${producto.precio}</p>
            <button onclick="agregarAlCarrito('${producto.nombre}', ${producto.precio})">
                Agregar al carrito
            </button>
        </div>
    `;

    contenedor.appendChild(card);
});

let total = 0;
const carrito = document.getElementById("carrito");
const totalSpan = document.getElementById("total");

function agregarAlCarrito(nombre, precio) {
    const li = document.createElement("li");
    li.textContent = `${nombre} - $${precio}`;
    carrito.appendChild(li);

    total += precio;
    totalSpan.textContent = total;
}
