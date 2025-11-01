document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector("form");
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    const usuario = document.getElementById("usuario").value.trim();
    const password = document.getElementById("password").value.trim();

    if (!usuario || !password) {
      alert("Por favor, completa todos los campos.");
      return;
    }

    // Aquí iría la lógica real de autenticación
    alert("¡Bienvenido, " + usuario + "!");
    // window.location.href = "perfil.html"; // Redirigir si es necesario
  });
});