document.addEventListener("DOMContentLoaded", function () {
  const modal = document.getElementById("reservaModal");
  const modalVuelo = document.getElementById("modalVuelo");
  const modalPrecio = document.getElementById("modalPrecio");

  modal.addEventListener("show.bs.modal", function (event) {
    const button = event.relatedTarget;
    const vuelo = button.getAttribute("data-vuelo");
    const precio = button.getAttribute("data-precio");

    modalVuelo.value = vuelo;
    modalPrecio.value = "$" + precio;
  });

  const buscadorForm = document.getElementById("buscadorForm");
  const destinoSelect = document.getElementById("destino");
  const fechaInput = document.getElementById("fecha");
  const cards = document.querySelectorAll(".vuelo-card");
  const contenedor = document.getElementById("resultado");

  buscadorForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const destino = destinoSelect.value.trim().toLowerCase();
    const fecha = fechaInput.value;
    let visibles = 0;

    cards.forEach(card => {
      const cardDestino = card.getAttribute("data-destino").toLowerCase();
      const cardFecha = card.getAttribute("data-fecha");

      const coincideDestino = destino === "" || cardDestino.includes(destino);
      const coincideFecha = fecha === "" || cardFecha === fecha;

      if (coincideDestino && coincideFecha) {
        card.style.display = "block";
        visibles++;
      } else {
        card.style.display = "none";
      }
    });

    let mensaje = document.getElementById("mensaje-no-resultados");
    if (!mensaje) {
      mensaje = document.createElement("div");
      mensaje.id = "mensaje-no-resultados";
      mensaje.className = "alert alert-warning mt-3 text-center";
      contenedor.appendChild(mensaje);
    }

    if (visibles === 0) {
      mensaje.innerHTML = `
          No se encontraron vuelos disponibles ${destino ? 'para <strong>' + destino.toUpperCase() + '</strong>' : ''
        }.
        `;
      mensaje.style.display = "block";
    } else {
      mensaje.style.display = "none";
    }
  });
});

function cambiarPasajero(tipo, cambio) {
  const span = document.getElementById(tipo);
  if (!span) return;

  let valor = parseInt(span.textContent);
  valor += cambio;

  if (valor < 0) valor = 0;
  if (valor > 9) valor = 9;

  span.textContent = valor;
}
