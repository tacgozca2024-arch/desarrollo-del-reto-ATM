document.addEventListener("DOMContentLoaded", () => {

  const mensaje = document.getElementById("mensaje");

  let tipo  = localStorage.getItem("tipoOperacion");
  let monto = localStorage.getItem("ultimoRetiro");

  if (tipo === "retiro") {
    mensaje.textContent = "Has retirado S/ " + monto;
  } else if (tipo === "ingreso") {
    mensaje.textContent = "Has ingresado S/ " + monto;
  }

  mensaje.textContent = "S/ " + monto;
  setTimeout(() => {
    window.location.href = "index.html";
  }, 5000);

});