document.addEventListener("DOMContentLoaded", () => {
    const usuarioActual = window.usuarioActual || "Invitado";
    const storageKey = `carrito_${usuarioActual}`;

    const reservaForm = document.getElementById("reservaForm");
    const carritoItems = document.getElementById("carrito-items");
    const carritoTotal = document.getElementById("carrito-total");
    const btnVaciar = document.getElementById("vaciarCarrito");
    const btnConfirmar = document.getElementById("confirmarCompra");

    let carrito = JSON.parse(localStorage.getItem(storageKey)) || [];

    function guardarCarrito() {
        localStorage.setItem(storageKey, JSON.stringify(carrito));
    }

    if (reservaForm) {
        reservaForm.addEventListener("submit", (e) => {

            e.preventDefault();

            const vuelo = document.getElementById("modalVuelo").value;
            let precioTexto = document.getElementById("modalPrecio").value || "";
            precioTexto = precioTexto.replace("$", "").trim();
            const precioUnitario = parseFloat(precioTexto) || 0;

            const nombre = document.getElementById("passengerName").value.trim();
            const adultos = parseInt(document.getElementById("adultos").textContent) || 0;
            const ninos = parseInt(document.getElementById("ninos").textContent) || 0;
            const bebes = parseInt(document.getElementById("bebes").textContent) || 0;
            const totalPasajeros = adultos + ninos + bebes;

            if (!nombre) {
                alert("Por favor ingresa el nombre del pasajero.");
                return;
            }
            if (totalPasajeros <= 0) {
                alert("Debe haber al menos un pasajero.");
                return;
            }

            const totalReserva = precioUnitario * totalPasajeros;

            const reserva = {
                vuelo,
                nombre,
                adultos,
                ninos,
                bebes,
                totalPasajeros,
                precioUnitario,
                totalReserva,
                fecha: new Date().toLocaleString()
            };

            carrito.push(reserva);
            guardarCarrito();
            actualizarCarrito();

            const modal = bootstrap.Modal.getInstance(document.getElementById("reservaModal"));
            if (modal) modal.hide();

            reservaForm.reset();
            document.getElementById("adultos").textContent = "1";
            document.getElementById("ninos").textContent = "0";
            document.getElementById("bebes").textContent = "0";
        });

    }
    function actualizarCarrito() {
        carritoItems.innerHTML = "";
        let totalGeneral = 0;

        if (carrito.length === 0) {
            carritoItems.innerHTML = `<p>Tu carrito está vacío.</p>`;
            carritoTotal.textContent = "$0.00";
            return;
        }

        carrito.forEach((item, index) => {
            totalGeneral += item.totalReserva;

            let detallePasajeros = [];
            if (item.adultos > 0) detallePasajeros.push(`${item.adultos} adulto${item.adultos > 1 ? "s" : ""}`);
            if (item.ninos > 0) detallePasajeros.push(`${item.ninos} niño${item.ninos > 1 ? "s" : ""}`);
            if (item.bebes > 0) detallePasajeros.push(`${item.bebes} bebé${item.bebes > 1 ? "s" : ""}`);
            const detalleTexto = detallePasajeros.join(", ");

            const div = document.createElement("div");
            div.classList.add("d-flex", "justify-content-between", "align-items-center", "mb-2", "gap-2");
            div.innerHTML = `
                <div class="flex-grow-1">
                <strong>${escapeHtml(item.vuelo)}</strong><br>
                <small>${escapeHtml(item.nombre)} — ${detalleTexto}</small>
                <div class="small text-muted">Precio unitario: $${item.precioUnitario.toFixed(2)}</div>
                <div class="small text-muted">${item.fecha}</div>
            </div>

            <div class="text-end">
                <div><strong>$${item.totalReserva.toFixed(2)}</strong></div>
                <button class="btn btn-sm btn-outline-danger mt-1" data-index="${index}">
                <i class="bi bi-trash"></i>
                </button>
            </div>
            `;
            carritoItems.appendChild(div);
        });

        carritoTotal.textContent = `$${totalGeneral.toFixed(2)}`;

        carritoItems.querySelectorAll('button[data-index]').forEach(btn => {
            btn.addEventListener('click', () => {
                const idx = parseInt(btn.getAttribute('data-index'), 10);
                eliminarDelCarrito(idx);
            });
        });
    }

    function eliminarDelCarrito(index) {
        carrito.splice(index, 1);
        guardarCarrito();
        actualizarCarrito();
    }

    btnVaciar?.addEventListener("click", () => {
        if (confirm("¿Vaciar tu carrito?")) {
            carrito = [];
            guardarCarrito();
            actualizarCarrito();
        }
    });

    btnConfirmar?.addEventListener("click", () => {
        if (carrito.length === 0) {
            alert("No tienes reservas en el carrito.");
            return;
        }
        let resumen = carrito.map(c =>
            `${c.vuelo} (${c.totalPasajeros} pasaj.) - $${c.totalReserva.toFixed(2)}`
        ).join("\n");
        let total = carrito.reduce((sum, c) => sum + c.totalReserva, 0);
        alert(`Compra confirmada para ${usuarioActual}\n\n${resumen}\n\nTotal: $${total.toFixed(2)}`);
        carrito = [];
        localStorage.removeItem(storageKey);
        actualizarCarrito();
    });

    function escapeHtml(str) {
        return String(str)
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#039;");
    }

    actualizarCarrito();
});
