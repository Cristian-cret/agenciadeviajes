  const params = new URLSearchParams(window.location.search);
  const pais = params.get("pais");

  const destinos = {
    peru: {
      titulo: "Descubre Perú",
      lugares: [
        { img: "agenciaDeViaje/infoDeLugares/Lima.png", nombre: "Machu Picchu", precio: "$500.00*", dias: "7 Días" },
        { img: "agenciaDeViaje/infoDeLugares/Lima.png", nombre: "Cusco", precio: "$350.00*", dias: "5 Días" },
        { img: "agenciaDeViaje/infoDeLugares/Lima.png", nombre: "Arequipa", precio: "$400.00*", dias: "6 Días" },
        { img: "agenciaDeViaje/infoDeLugares/Lima.png", nombre: "Lima", precio: "$300.00*", dias: "4 Días" }
      ],
      ofertas: [
        { img: "agenciaDeViaje/extra.img/RioDeJaneiro.png", nombre: "Paquete Andes" },
        { img: "agenciaDeViaje/extra.img/RioDeJaneiro.png", nombre: "Costa y Sierra" }
      ]
    },
    venezuela: {
      titulo: "Descubre Venezuela",
      lugares: [
        { img: "agenciaDeViaje/extra.img/ViajaSinPasaporte.png", nombre: "Salto Ángel", precio: "$450.00*", dias: "6 Días" },
        { img: "agenciaDeViaje/extra.img/ViajaSinPasaporte.png", nombre: "Los Roques", precio: "$380.00*", dias: "5 Días" },
        { img: "agenciaDeViaje/extra.img/ViajaSinPasaporte.png", nombre: "Isla Margarita", precio: "$420.00*", dias: "7 Días" },
        { img: "agenciaDeViaje/extra.img/ViajaSinPasaporte.png", nombre: "Mérida", precio: "$360.00*", dias: "4 Días" }
      ],
      ofertas: [
        { img: "agenciaDeViaje/extra.img/RioDeJaneiro.png", nombre: "Aventura Amazónica" },
        { img: "agenciaDeViaje/extra.img/RioDeJaneiro.png", nombre: "Caribe Venezolano" }
      ]
    },
    colombia: {
      titulo: "Descubre Colombia",
      lugares: [
        { img: "agenciaDeViaje/infoDeLugares/Cali.png", nombre: "Cali", precio: "$390.00*", dias: "5 Días" },
        { img: "agenciaDeViaje/infoDeLugares/Cali.png", nombre: "Cartagena", precio: "$450.00*", dias: "6 Días" },
        { img: "agenciaDeViaje/infoDeLugares/Cali.png", nombre: "Bogotá", precio: "$410.00*", dias: "5 Días" },
        { img: "agenciaDeViaje/infoDeLugares/Cali.png", nombre: "Medellín", precio: "$430.00*", dias: "6 Días" }
      ],
      ofertas: [
        { img: "agenciaDeViaje/extra.img/RioDeJaneiro.png", nombre: "Café Colombiano Tour" },
        { img: "agenciaDeViaje/extra.img/RioDeJaneiro.png", nombre: "Caribe Colombiano" }
      ]
    },
    brasil: {
      titulo: "Descubre Brasil",
      lugares: [
        { img: "agenciaDeViaje/infoDeLugares/SantoDomingo.png", nombre: "Río de Janeiro", precio: "$500.00*", dias: "7 Días" },
        { img: "agenciaDeViaje/infoDeLugares/SantoDomingo.png", nombre: "São Paulo", precio: "$420.00*", dias: "5 Días" },
        { img: "agenciaDeViaje/infoDeLugares/SantoDomingo.png", nombre: "Salvador de Bahía", precio: "$460.00*", dias: "6 Días" },
        { img: "agenciaDeViaje/infoDeLugares/SantoDomingo.png", nombre: "Brasilia", precio: "$430.00*", dias: "5 Días" }
      ],
      ofertas: [
        { img: "agenciaDeViaje/extra.img/RioDeJaneiro.png", nombre: "Carnaval Brasileño" },
        { img: "agenciaDeViaje/extra.img/RioDeJaneiro.png", nombre: "Playas de Brasil" }
      ]
    }
  };

  const destino = destinos[pais];

  if (destino) {
    // Cambiar título
    document.querySelector("h1").textContent = destino.titulo;

    // Llenar lugares
    const lugaresContainer = document.querySelector(".row.g-4");
    lugaresContainer.innerHTML = destino.lugares.map((l, i) => `
      <div class="col-md-3 col-sm-6">
        <div class="card card-hover shadow-lg" data-aos="fade-up" data-aos-delay="${i * 100}">
          <img src="${l.img}" class="card-img-top img-hover" alt="${l.nombre}">
          <div class="card-body text-center">
            <h6 class="fw-bold">${l.nombre}</h6>
            <p class="text-muted mb-1">Precio de:</p>
            <p class="fs-5 text-primary fw-bold">${l.precio}</p>
            <p class="small text-muted">Ida y vuelta / Por ${l.dias}</p>
            <a href="/reserva" class="btn btn-primary w-100">Reserva ahora</a>
          </div>
        </div>
      </div>
    `).join("");

    // Llenar ofertas
    const ofertasContainer = document.querySelectorAll(".row.g-4")[1];
    ofertasContainer.innerHTML = destino.ofertas.map((o, i) => `
      <div class="col-md-6">
        <div class="card card-hover shadow-lg" data-aos="zoom-in" data-aos-delay="${i * 200}">
          <img src="${o.img}" class="card-img-top img-hover" alt="${o.nombre}">
          <div class="card-body text-center">
            <h6 class="fw-bold text-primary">${o.nombre}</h6>
          </div>
        </div>
      </div>
    `).join("");
  }
