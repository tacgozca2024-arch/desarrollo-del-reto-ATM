const dniInput = document.getElementById("dniInput");
dniInput.addEventListener("input", ()=>{

  dniInput.value = dniInput.value.replace(/\D/g, '');

  if(dniInput.value.length === 8){

    window.location.href = "pantalla3.html";

  }

});