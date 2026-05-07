let tiempoInactividad;
function reiniciarTimer(){
  clearTimeout(tiempoInactividad);
  tiempoInactividad = setTimeout(() => {
    window.location.href = "index.html";
  }, 10000);
}

document.addEventListener("mousemove", reiniciarTimer);
document.addEventListener("keypress", reiniciarTimer);
document.addEventListener("click", reiniciarTimer);

reiniciarTimer();

const retirarBtn = document.getElementById("retirarBtn");
const ingresarMontoBtn = document.getElementById("ingresarMontoBtn");
const consultarSaldoBtn = document.getElementById("consultarSaldoBtn");

if (retirarBtn) {
  retirarBtn.addEventListener("click", () => {
    window.location.href = "pantalla5.html";
  });
}

if (ingresarMontoBtn) {
  ingresarMontoBtn.addEventListener("click", () => {
    window.location.href = "imonto.html";
  });
}

if (consultarSaldoBtn) {
  consultarSaldoBtn.addEventListener("click", () => {
    window.location.href = "consultaSaldo.html";
  });
}