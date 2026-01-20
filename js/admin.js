const lista = document.getElementById("usuariosAdmin");
const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

usuarios.forEach(u => {
    const li = document.createElement("li");
    li.textContent = `${u.nombre} - ${u.email}`;
    lista.appendChild(li);
});

function guardarArchivo() {
    const archivo = document.getElementById("archivo").files[0];
    if (!archivo) return alert("Selecciona un archivo");

    let galeria = JSON.parse(localStorage.getItem("galeria")) || [];
    galeria.push(archivo.name);

    localStorage.setItem("galeria", JSON.stringify(galeria));
    alert("Archivo guardado (simulado en local)");
}
