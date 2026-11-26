// Array cu imaginile din folderul ../MEDIA.
const images = [
    "../MEDIA/g1.svg",
    "../MEDIA/g2.svg",
    "../MEDIA/g3.svg"
];

// Obtinem elementul principal din DOM.
const mainImage = document.getElementById("carousel-image");

// Verificam daca elementul exista.
if (!mainImage) throw new Error("Imaginea caruselului nu a fost gasita.");

let currentIndex = 0;

// Functie care schimba imaginea mare.
function showNextImage() {
    currentIndex = (currentIndex + 1) % images.length;
    mainImage.src = images[currentIndex];
}

// Slider automat la 3 secunde.
setInterval(showNextImage, 3000);
