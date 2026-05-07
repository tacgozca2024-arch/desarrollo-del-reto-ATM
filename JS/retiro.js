document.addEventListener("DOMContentLoaded", () => {

  const saldoTexto = document.getElementById("saldoTexto");
  const verSaldoBtn = document.getElementById("verSaldoBtn");
  const confirmarBtn = document.getElementById("confirmarBtn");
  const montoInput = document.getElementById("monto");
  const botones = document.querySelectorAll(".monto-btn");

  if (!localStorage.getItem("saldo")) {
    localStorage.setItem("saldo", 2500);
    localStorage.setItem("tipoOperacion", "retiro");
    localStorage.setItem("ultimoMonto", monto); 
  }

  let visible = false;
  verSaldoBtn.addEventListener("click", () => {

    let saldo = parseInt(localStorage.getItem("saldo"));
    if (!visible) {
      saldoTexto.textContent = "S/ " + saldo;
      verSaldoBtn.textContent = "🙈 Ocultar saldo";
      visible = true;
    } else {
      saldoTexto.textContent = "••••••";
      verSaldoBtn.textContent = "👁 Ver saldo";
      visible = false;
    }
  });

  montoInput.addEventListener("input", () => {

    if (montoInput.value > 0) {
      confirmarBtn.disabled = false;
      confirmarBtn.style.cursor = "pointer";
    } else {
      confirmarBtn.disabled = true;
      confirmarBtn.style.cursor = "not-allowed";
    }

  });

  botones.forEach(btn => {

    btn.addEventListener("click", () => {
      const valor = btn.textContent.replace("S/ ", "");
      montoInput.value = valor;
      confirmarBtn.disabled = false;
      confirmarBtn.style.cursor = "pointer";
    });
  });

  confirmarBtn.addEventListener("click", () => {

    let saldo = parseInt(localStorage.getItem("saldo"));
    let monto = parseInt(montoInput.value);

    if (!monto || monto <= 0) {
      alert("Ingresa un monto válido ⚠️");
      return;
    }
    if (monto > saldo) {
      alert("Saldo insuficiente ❌");
      return;
    }

    saldo -= monto;
    localStorage.setItem("saldo", saldo);
    localStorage.setItem("ultimoRetiro", monto);
    
    window.location.href = "autorizando.html";

  });

});