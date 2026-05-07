document.addEventListener("DOMContentLoaded", () => {

  const saldoTotal = document.getElementById("saldoTotal");
  const backBtn = document.getElementById("BackBtn");

  let saldo = localStorage.getItem("saldo");
  saldoTotal.textContent = "S/ " + saldo;

  console.log(backBtn);

  if (backBtn) {
    backBtn.addEventListener("click", () => {
      window.location.href = "pantalla4.html";
    });
  }
});