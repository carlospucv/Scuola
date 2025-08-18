document.addEventListener('DOMContentLoaded', () => {
  const tallaBtns = document.querySelectorAll('.tallas button');
  tallaBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      tallaBtns.forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');
    });
  });
});
document.addEventListener('DOMContentLoaded', () => {
  const tallaBtns = document.querySelectorAll('.tallas button');
  const comprarBtn = document.getElementById('comprarBtn');
  let tallaSeleccionada = null;

  tallaBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      tallaBtns.forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');
      tallaSeleccionada = btn.textContent;
    });
  });

  comprarBtn.addEventListener('click', () => {
    if (!tallaSeleccionada) {
      alert('Por favor, selecciona una talla antes de continuar.');
      return;
    }
    // Redirigir a formulario.html con la talla en la URL
    window.location.href = `formulario.html?talla=${encodeURIComponent(tallaSeleccionada)}`;
  });
});

















