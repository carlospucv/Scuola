const perfiles = [
  {
    nombre: "Danko Koscina",
    edad: 22,
    intereses: "Mujeres, Más mujeres, Italianas",
    foto: "https://randomuser.me/api/portraits/men/32.jpg"
  },
  {
    nombre: "Ruben Vásquez",
    edad: 24,
    intereses: "Drogas, Alcohol, Estar con la EX",
    foto: "https://randomuser.me/api/portraits/men/65.jpg"
  },
  {
    nombre: "Juan Pablo Castro",
    edad: 21,
    intereses: "Banda, Futbol, Mujeres",
    foto: "https://randomuser.me/api/portraits/men/41.jpg"
  },
  {
    nombre: "Lucas Cuneo",
    edad: 23,
    intereses: "Futbol, Brawl Start, Mujeres",
    foto: "https://randomuser.me/api/portraits/men/75.jpg"
  }, 
  {
    nombre: "Mateo Aqueveque",
    edad: 25,
    intereses: "Mujeres, Alcohol, Lucas Cuneo",
    foto: "https://randomuser.me/api/portraits/men/52.jpg"
  },
  {
    nombre: "Sebastian Ortiz",
    edad: 20,
    intereses: "Futbol, drogas, mujeres",
    foto: "https://randomuser.me/api/portraits/men/22.jpg"
  }
];
let indice = 0;
const nombre = document.getElementById("nombre");
const edad = document.getElementById("edad");
const intereses = document.getElementById("intereses");
const foto = document.getElementById("foto-perfil");
const mensaje = document.getElementById("mensaje-match");

// Inicializar el primer perfil al cargar la página
mostrarPerfil(indice);


function mostrarPerfil(i) {
  const perfil = perfiles[i];
  nombre.textContent = perfil.nombre;
  edad.textContent = `Edad: ${perfil.edad}`;
  intereses.textContent = `Intereses: ${perfil.intereses}`;
  foto.src = perfil.foto;
}

document.getElementById("no-btn").addEventListener("click", () => {
  if (indice < perfiles.length - 1) {
    indice++;
    mostrarPerfil(indice);
  } else {
    mensaje.textContent = "No hay más perfiles.";
  }
});

document.getElementById("si-btn").addEventListener("click", () => {
  mensaje.textContent = "¡Match!";
  mensaje.style.opacity = "1";
  setTimeout(() => {
    mensaje.style.opacity = "0";
    if (indice < perfiles.length - 1) {
      indice++;
      mostrarPerfil(indice);
    } else {
      mensaje.textContent = "No hay más perfiles.";
      mensaje.style.opacity = "1";
        window.location.href = "critica.html";
    }
  }, 1500);

});

 

