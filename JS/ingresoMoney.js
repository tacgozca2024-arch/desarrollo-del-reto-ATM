document.addEventListener("DOMContentLoaded", () => {

  const mensaje = document.getElementById("mensaje");
  const backBtn = document.getElementById("BackBtn");

  let monto = localStorage.getItem("ultimoMonto");
  mensaje.textContent = "S/ " + monto;

  backBtn.addEventListener("click", () => {
    window.location.href = "pantalla4.html";
  });

});