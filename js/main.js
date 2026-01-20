const zonas = {
    pesas: {
        titulo: "Zona de Pesas",
        descripcion: "Área equipada con máquinas de última generación, barras olímpicas, discos, racks y espacio para entrenamiento de fuerza.",
        imagenes: [
            "media/areas/pesas1.jpg",
            "media/areas/pesas2.jpg",
            "media/areas/pesas3.jpg"
        ]
    },
    cardio: {
        titulo: "Zona Cardio",
        descripcion: "Espacio dedicado a mejorar tu resistencia con caminadoras, bicicletas, elípticas y máquinas cardiovasculares.",
        imagenes: [
            "media/areas/cardio1.jpg",
            "media/areas/cardio2.jpg",
            "media/areas/cardio3.jpg"
        ]
    },
    funcional: {
        titulo: "Zona Funcional",
        descripcion: "Área para entrenamientos funcionales, cross training, circuitos y ejercicios de alto rendimiento.",
        imagenes: [
            "media/areas/funcional1.jpg",
            "media/areas/funcional2.jpg",
            "media/areas/funcional3.jpg"
        ]
    }
};

function abrirZona(tipo) {
    const zona = zonas[tipo];

    document.getElementById("zona-titulo").textContent = zona.titulo;
    document.getElementById("zona-descripcion").textContent = zona.descripcion;

    const galeria = document.getElementById("zona-galeria");
    galeria.innerHTML = "";

    zona.imagenes.forEach(img => {
        const imagen = document.createElement("img");
        imagen.src = img;
        galeria.appendChild(imagen);
    });

    document.getElementById("zona-modal").classList.remove("oculto");
}

function cerrarZona() {
    document.getElementById("zona-modal").classList.add("oculto");
}
