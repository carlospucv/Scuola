window.onload = function() {
    alert("Bienvenido/a a mi blog");
};
function enviarFormulario() {
    let nombre =  document.getElementById("nombre").value;
    let mensaje=    document.getElementById("mensaje").value;

    alert("Gracias por tu mensaje,"+ nombre +":\n"+ mensaje);
    return false;
}

