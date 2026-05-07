const loginScreen = document.getElementById("loginScreen");
const menuScreen = document.getElementById("menuScreen");

const ingresarBtn = document.querySelector(".main-btn");
const salirBtn = document.querySelector(".logout-btn");

ingresarBtn.addEventListener("click", ()=>{

  loginScreen.classList.remove("active");
  menuScreen.classList.add("active");

});

salirBtn.addEventListener("click", ()=>{

  menuScreen.classList.remove("active");
  loginScreen.classList.add("active");

});

