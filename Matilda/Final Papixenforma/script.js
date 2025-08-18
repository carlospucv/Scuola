const rutinas = [
    "10 minutos de cardio + 3 series de sentadillas + 3 series de abdominales",
    "15 minutos de caminata rápida + 3 series de flexiones",
    "20 minutos de bicicleta estática + 2 series de planchas",
    "5 minutos de estiramiento + 3 series de burpees + 3 series de saltos de tijera"
];

function mostrarRutina() {
    const rutinaDelDia = rutinas[Math.floor(Math.random() * rutinas.length)];
    document.getElementById("rutinaDelDia").innerText = rutinaDelDia;
}

const progreso = [];

document.getElementById("seguimientoForm").addEventListener("submit", function(event) {
    event.preventDefault();
    const peso = document.getElementById("peso").value;
    const fecha = document.getElementById("fecha").value;

    progreso.push({ peso, fecha });
    mostrarProgreso();
    this.reset();
});

function mostrarProgreso() {
    const historial = document.getElementById("historialProgreso");
    historial.innerHTML = "<h3>Historial de Progreso</h3><ul>" +
        progreso.map(entry => `<li>${entry.fecha}: ${entry.peso} kg</li>`).join('') +
        "</ul>";
}