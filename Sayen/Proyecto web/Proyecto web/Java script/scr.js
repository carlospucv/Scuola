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

function likeFunction(x) {
  if (x.innerHTML.includes("✓")) {
    x.style.fontWeight = "bold";
    x.innerHTML = '<b><i class="fa fa-thumbs-up"></i> Like</b>';
  } else {
    x.style.fontWeight = "bold";
    x.innerHTML = '✓ Liked';
  }
}

function myFunction(dots, moreText, btnText) {
  if (dots.style.display === "none") {
    dots.style.display = "inline";
    moreText.style.display = "none";
    btnText.innerHTML = "<b> Leer más</b>";
  } else {
    dots.style.display = "none";
    moreText.style.display = "inline";
    btnText.innerHTML = "<b> Leer menos</b>";
  }
}

function checkQuiz(event) {
  event.preventDefault(); 

  const form = document.getElementById("quizForms");
  const q1 = form.q1.value;
  const q2 = form.q2.value;
  const q3 = form.q3.value;
  const q4 = form.q4.value;
  const resultText = document.getElementById("quizMessage");
  const button = document.getElementById("sendButton");

  if (!q1 || !q2 || !q3 || !q4) {
    resultText.innerText = "Por favor, responde todas las preguntas.";
    resultText.style.color = "yellow";
    return;
  }


  let score = 0;
  if (q1 === "b") score++;
  if (q2 === "c") score++;
  if (q3 === "b") score++;
  if (q4 === "c") score++;

  if (score === 4) {
    resultText.innerText = "Titulo: Alquimista del Vacío";
    resultText.style.color = "lightgreen";
    button.textContent = '✓ ENVIADO';
    button.disabled = true;
  } else {
    resultText.innerText = `Has acertado ${score} de 4 preguntas. Titulo: Alma Perdida en el Vacio`;
    resultText.style.color = "orange";  
    button.textContent = '✓ ENVIADO';
    button.disabled = true;
  }
}