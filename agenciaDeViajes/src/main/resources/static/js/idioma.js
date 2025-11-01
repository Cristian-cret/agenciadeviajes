document.addEventListener("DOMContentLoaded", () => {
  const idiomaBtn = document.querySelector('.idioma-btn');
  const idiomaLinks = document.querySelectorAll('.idioma-lista a');

  // Elementos a traducir
  const heroTitulo = document.querySelector('.hero-text h1');
  const heroTexto = document.querySelector('.hero-text p');
  const heroBtn = document.querySelector('.hero-text .btn-lg');

  // Traducciones
  const traducciones = {
    ES: {
      titulo: "Bienvenido a mi Web",
      texto: "Interactiva, dinámica y responsive",
      boton: "Explorar"
    },
    EN: {
      titulo: "Welcome to my Web",
      texto: "Interactive, dynamic and responsive",
      boton: "Explore"
    },
    FR: {
      titulo: "Bienvenue sur mon site",
      texto: "Interactif, dynamique et responsive",
      boton: "Explorer"
    },
    IT: {
      titulo: "Benvenuto nel mio sito",
      texto: "Interattivo, dinamico e responsive",
      boton: "Esplora"
    }
  };

  // Cambiar idioma al hacer clic
  idiomaLinks.forEach(link => {
    link.addEventListener('click', function (e) {
      e.preventDefault();

      const lang = this.textContent.trim(); // ES, EN, FR, IT
      const imgSrc = this.querySelector('img').src;

      // Actualizar botón del idioma
      idiomaBtn.innerHTML = `<img src="${imgSrc}" width="24" alt="${lang}"> ${lang} <span class="flecha">&#9662;</span>`;

      // Actualizar textos del Hero
      if (traducciones[lang]) {
        heroTitulo.textContent = traducciones[lang].titulo;
        heroTexto.textContent = traducciones[lang].texto;
        heroBtn.textContent = traducciones[lang].boton;
      }
    });
  });
});
