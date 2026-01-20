const contenedor = document.getElementById("galeria");
const archivos = JSON.parse(localStorage.getItem("galeria")) || [];

archivos.forEach(a => {
    if (a.endsWith(".mp4")) {
        contenedor.innerHTML += `<video src="media/uploads/${a}" controls width="200"></video>`;
    } else {
        contenedor.innerHTML += `<img src="media/uploads/${a}" width="200">`;
    }
});
