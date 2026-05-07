const montoIngreso = document.getElementById("montoIngreso");
const confirmarIngresoBtn = document.getElementById("confirmarIngresoBtn");
const saldoTexto = document.getElementById("saldoTexto");
const verSaldoBtn = document.getElementById("verSaldoBtn");

if (!localStorage.getItem("saldo")) {
  localStorage.setItem("saldo", 3500);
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


montoIngreso.addEventListener("input", () => {
  if (montoIngreso.value > 0) {
    confirmarIngresoBtn.disabled = false;
  } else {
    confirmarIngresoBtn.disabled = true;
  }
});

confirmarIngresoBtn.addEventListener("click", () => {
  let saldo = parseInt(localStorage.getItem("saldo"));
  let monto = parseInt(montoIngreso.value);

  if (!monto || monto <= 0) {
    alert("Ingresa un monto válido ⚠️");
    return;
  }

  let nuevoSaldo = saldo + monto;
  localStorage.setItem("saldo", nuevoSaldo);
  localStorage.setItem("tipoOperacion", "ingreso");
  localStorage.setItem("ultimoMonto", monto);
  localStorage.setItem("saldoFinal", nuevoSaldo);
  window.location.href = "ingresoMoney.html";
});