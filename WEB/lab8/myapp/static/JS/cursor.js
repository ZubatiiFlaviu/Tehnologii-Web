// Creeaza un element div care va fi cursorul personalizat.
const cursor = document.createElement("div");

// Seteaza un ID pentru acest element ca sa putem aplica stiluri CSS usor.
cursor.id = "cursor";

// Adauga elementul creat in corpul documentului.
document.body.appendChild(cursor);

// Initializeaza nuanta culorii la 0.
let hue = 0;

// Asculta miscarea mouse-ului pe intreaga pagina.
document.addEventListener("mousemove", (event) => {
    cursor.style.left = `${event.clientX}px`;
    cursor.style.top = `${event.clientY}px`;
});

// Schimba culoarea cursorului ciclic pentru un efect curcubeu.
function animateColor() {
    hue = (hue + 1) % 360;
    cursor.style.backgroundColor = `hsl(${hue}, 100%, 50%)`;
    cursor.style.boxShadow = `0 0 15px hsl(${hue}, 100%, 50%)`;
    requestAnimationFrame(animateColor);
}

// Porneste animatia.
animateColor();
