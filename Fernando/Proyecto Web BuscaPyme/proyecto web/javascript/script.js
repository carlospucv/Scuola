  const formulario = document.getElementById("form-contacto");
  const confirmacion = document.getElementById("confirmacion");

  formulario.addEventListener("submit", function (e) {
    e.preventDefault();

    // Reinicia posibles clases anteriores
    confirmacion.classList.remove("ocultar");
    confirmacion.style.display = "block";

    // Aparece con animación
    confirmacion.classList.add("mostrar");

    // Después de 4 segundos, empieza a desaparecer
    setTimeout(() => {
      confirmacion.classList.remove("mostrar");
      confirmacion.classList.add("ocultar");
    }, 4000);

    // Luego de 5 segundos, desaparece del DOM
    setTimeout(() => {
      confirmacion.style.display = "none";
      confirmacion.classList.remove("ocultar");
    }, 5000);

    // Limpia el formulario
    formulario.reset();
  });