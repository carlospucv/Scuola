document.getElementById("pollForm").addEventListener("submit", function(event) {
    event.preventDefault();

    const options = document.getElementsByName("class");
    let selected;
    for (const option of options) {
        if (option.checked) {
            selected = option.value;
            break;
        }
    }

    if (!selected) {
        alert("Please select an option before voting.");
        return;
    }

    // Simulated poll result (can be connected to backend for real votes)
    const pollResult = document.getElementById("pollResult");
    pollResult.innerHTML = `
        <h3>¡Gracias por Votar!</h3>
        <p>Tu voto es: <strong>${selected}</strong></p>
        <p>Resultados de encuesta:</p>
        <ul>
            <li>Ultimate: 35%</li>
            <li>Wii U / 3DS: 25%</li>
            <li>Brawl: 23%</li>
            <li>Melee: 18%</li>
            <li>64: 15%</li>
        </ul>
    `;
});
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
