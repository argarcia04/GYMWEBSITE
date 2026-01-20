const horarios = [
    "Lunes - Pecho",
    "Martes - Espalda",
    "Miércoles - Piernas",
    "Jueves - Brazos",
    "Viernes - Full Body"
];

const ul = document.getElementById("listaHorarios");
horarios.forEach(h => {
    const li = document.createElement("li");
    li.textContent = h;
    ul.appendChild(li);
});
