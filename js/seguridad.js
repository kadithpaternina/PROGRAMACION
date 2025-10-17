// Constantes correctas
const USUARIO_CORRECTO = "admin";
const CLAVE_CORRECTA = "123";

function verificar() {
  // Capturar valores de las cajas
  const usuario = document.getElementById("usuario").value;
  const clave = document.getElementById("clave").value;
  const resultado = document.getElementById("resultado");

  // Condicional para comparar
  if (usuario === USUARIO_CORRECTO && clave === CLAVE_CORRECTA) {
   // resultado.textContent = "✅ Acceso permitido. Bienvenido " + usuario + "!";
    // Redirigir a otra página
     resultado.style.color = "green";
   
    setTimeout(() => {
      window.location.href = "presentacion.html";
    }, 1500);
  } else {
    resultado.textContent = "❌ Usuario o contraseña incorrectos.";
    resultado.style.color = "red";
  }
    document.getElementById("usuario").value = "";
    document.getElementById("clave").value = "";
}