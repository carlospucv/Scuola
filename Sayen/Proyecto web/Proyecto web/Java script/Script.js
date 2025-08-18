function w3_toggle() {
  var sidebar = document.getElementById("mySidebar");
  var overlay = document.getElementById("myOverlay");
  if (sidebar.style.display === "block") {
    sidebar.style.display = "none";
    overlay.style.display = "none";
  } else {
    sidebar.style.display = "block";
    overlay.style.display = "block";
  }
}

function w3_close() {
  document.getElementById("mySidebar").style.display = "none";
  document.getElementById("myOverlay").style.display = "none";
}

function onClick(element) {
  document.getElementById("img01").src = element.src;
  document.getElementById("modal01").style.display = "block";
}

function toggleDropdown(id) {
  const content = document.getElementById(id);
  if (content.style.display === "block") {
    content.style.display = "none";
  } else {
    content.style.display = "block";
  }
}

function onClick(element) {
  document.getElementById("img01").src = element.src;
  document.getElementById("modal01").style.display = "block";
}

function handleSend(event, form) {
  event.preventDefault(); 
  const button = form.querySelector('#sendButton');
  const span = button.querySelector('span');
  button.textContent = '✓ ENVIADO' ;
  button.disabled = true;
  form.reset();
  alert('Gracias por enviar tu mensaje ദ്ദി˙ ᴗ ˙ )');
  return false;
}

function checkQuiz(event) {
  event.preventDefault(); 

  const form = document.getElementById("quizForm");
  const q1 = form.q1.value;
  const q2 = form.q2.value;
  const q3 = form.q3.value;
  const resultText = document.getElementById("quizMessage");
  const button = document.getElementById("sendButton");


  if (!q1 || !q2 || !q3) {
    resultText.innerText = "¡RESPONDE TODAS LAS PREGUNTAS!";
    resultText.style.color = "yellow";
    return;
  }

  let score = 0;
  if (q1 === "c") score++;
  if (q2 === "b") score++;
  if (q3 === "b") score++;


  if (score === 3) {
    resultText.innerText = "✧ദ്ദി( ˶^ᗜ^˶ )";
    resultText.style.color = "lightgreen";
    button.textContent = '✓ ENVIADO';
    button.disabled = true;
  } else {
    resultText.innerText = `Has acertado ${score} de 3 preguntas. ¡Se nota que no sabes nada! (≖_≖ )`;
    resultText.style.color = "orange";
    button.textContent = '✓ ENVIADO';
    button.disabled = true;
  }
}
  function toggleReadMore() {
  var dots = document.getElementById("dots");
  var more = document.getElementById("more");
  var btn = document.getElementById("readMoreBtn");

  if (dots.style.display === "none") {
    dots.style.display = "inline";
    btn.innerHTML = "Leer más >>";
    more.style.display = "none";
  } else {
    dots.style.display = "none";
    btn.innerHTML = "Leer menos <<";
    more.style.display = "inline";
  }
}
function toggleReadMore2() {
  var dots = document.getElementById("dots2");
  var more = document.getElementById("more2");
  var btn = document.getElementById("readMoreBtn2");

  if (dots.style.display === "none") {
    dots.style.display = "inline";
    btn.innerHTML = "Leer más >>";
    more.style.display = "none";
  } else {
    dots.style.display = "none";
    btn.innerHTML = "Leer menos <<";
    more.style.display = "inline";
  }
}

function myFunction(id) {
  var x = document.getElementById(id);
  if (x.className.indexOf("w3-show") == -1) {
    x.className += " w3-show";
  } else { 
    x.className = x.className.replace(" w3-show", "");
  }
}

function verMas() {
  const ocultos = document.querySelectorAll('.oculto');
  const boton = document.getElementById('toggleButton');

  const visible = ocultos[0].style.display === 'block';

  ocultos.forEach(div => {
    div.style.display = visible ? 'none' : 'block';
  });

  boton.textContent = visible ? 'Ver más ⯆' : 'Ver menos ▲';
}