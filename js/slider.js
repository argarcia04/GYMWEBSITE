const slides = [
    {
        title: "Entrena Más Fuerte",
        text: "Transforma tu cuerpo con nosotros",
        image: "media/banner.jpg"
    },
    {
        title: "Resultados Reales",
        text: "Planes personalizados para ti",
        image: "media/banner2.jpg"
    },
    {
        title: "Entrena Hoy",
        text: "No esperes más para cambiar",
        image: "media/banner3.jpg"
    }
];

let index = 0;
const hero = document.querySelector(".hero");
const title = document.getElementById("slider-title");
const text = document.getElementById("slider-text");

setInterval(() => {
    index = (index + 1) % slides.length;
    hero.style.backgroundImage =
        `linear-gradient(rgba(0,0,0,.65),rgba(0,0,0,.65)),url(${slides[index].image})`;
    title.textContent = slides[index].title;
    text.textContent = slides[index].text;
}, 4000);
