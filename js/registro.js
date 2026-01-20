const form = document.getElementById("registroForm");
const lista = document.getElementById("listaUsuarios");

let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

function mostrarUsuarios() {
    lista.innerHTML = "";
    usuarios.forEach(u => {
        const li = document.createElement("li");
        li.textContent = `${u.nombre} - ${u.email}`;
        lista.appendChild(li);
    });
}

form.addEventListener("submit", e => {
    e.preventDefault();

    const nombre = document.getElementById("nombre").value;
    const email = document.getElementById("email").value;

    usuarios.push({ nombre, email });
    localStorage.setItem("usuarios", JSON.stringify(usuarios));

    form.reset();
    mostrarUsuarios();
});

mostrarUsuarios();
