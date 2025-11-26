document.addEventListener("DOMContentLoaded", () => {
  const adminActivo = localStorage.getItem("adminActivo");
  const tabla = document.getElementById("tablaReservas");
  const estadoAsientos = document.getElementById("estadoAsientos");

  if (!adminActivo) {
    alert("⚠️ No tienes sesión activa como administrador.");
    window.location.href = "admin-login.html";
    return;
  }

  let reservas = [];
  let vuelos = [];

  if (adminActivo === "LATAM") {
    reservas = JSON.parse(localStorage.getItem("reservas_LATAM")) || [];
    vuelos = JSON.parse(localStorage.getItem("vuelos_LATAM")) || [];
  } else if (adminActivo === "Sky") {
    reservas = JSON.parse(localStorage.getItem("reservas_Sky")) || [];
    vuelos = JSON.parse(localStorage.getItem("vuelos_Sky")) || [];
  } else if (adminActivo === "Viva") {
    reservas = JSON.parse(localStorage.getItem("reservas_Viva")) || [];
    vuelos = JSON.parse(localStorage.getItem("vuelos_Viva")) || [];
  }

  // Mostrar reservas
  if (reservas.length === 0) {
    tabla.innerHTML = `<tr><td colspan="6" class="py-4 opacity-75">No hay reservas registradas aún.</td></tr>`;
  } else {
    reservas.forEach(r => {
      const fila = document.createElement("tr");
      fila.className = "border-b border-white/20 hover:bg-white/10";
      fila.innerHTML = `
        <td class="py-2">${r.usuario}</td>
        <td class="py-2">${r.celular}</td>
        <td class="py-2">${r.destino}</td>
        <td class="py-2">${r.hora}</td>
        <td class="py-2">S/ ${r.precio}</td>
        <td class="py-2">${r.fechaReserva}</td>
      `;
      tabla.appendChild(fila);
    });
  }

  // Mostrar estado de asientos
  if (vuelos.length > 0) {
    estadoAsientos.innerHTML = vuelos
      .map(v => `<p>✈️ <b>${v.destino}</b>: ${v.asientos} asientos disponibles</p>`)
      .join("");
  } else {
    estadoAsientos.innerHTML = `<p>No hay vuelos registrados aún.</p>`;
  }
});

function cerrarSesion() {
  localStorage.removeItem("adminActivo");
  alert("👋 Sesión cerrada correctamente.");
  window.location.href = "admin-login.html";
}
