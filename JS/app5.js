document.addEventListener("DOMContentLoaded", () => {

  const ahorroSoles = document.getElementById("ahorroSoles");
  const cancelBtn = document.getElementById("cancelBtn");

  ahorroSoles.addEventListener("click", () => {
    window.location.href = "retiro.html";
  });
  
  cancelBtn.addEventListener("click", () => {
    window.location.href = "pantalla4.html";
  });

});