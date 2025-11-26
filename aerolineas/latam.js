function volverAInicio() {
  window.location.href = "aerolineas.html";
}

// Cargar vuelos desde localStorage o valores iniciales
let vuelosLATAM = JSON.parse(localStorage.getItem("vuelos_LATAM")) || [
  { destino: "Arequipa", hora: "08:30 AM", precio: 350, asientos: 20 },
  { destino: "Lima", hora: "11:15 AM", precio: 320, asientos: 15 },
  { destino: "Cusco", hora: "03:45 PM", precio: 400, asientos: 12 },
  { destino: "Piura", hora: "07:00 PM", precio: 380, asientos: 9 },
];

// Mostrar vuelos
const contenedor = document.getElementById("listaVuelos");
vuelosLATAM.forEach((vuelo, i) => {
  const card = document.createElement("div");
  card.className = "bg-white/10 backdrop-blur-md p-6 rounded-xl shadow-lg flex flex-col justify-between";
  card.innerHTML = `
    <h3 class="text-xl font-bold mb-2">${vuelo.destino}</h3>
    <p>🕓 <b>Hora:</b> ${vuelo.hora}</p>
    <p>💰 <b>Precio:</b> S/ ${vuelo.precio}</p>
    <p>💺 <b>Asientos disponibles:</b> <span id="asientos-${i}">${vuelo.asientos}</span></p>
    <button onclick="reservarVuelo(${i})" class="bg-yellow-400 hover:bg-yellow-500 text-black font-semibold py-2 mt-4 rounded-lg">Reservar</button>
  `;
  contenedor.appendChild(card);
});

// Guardar los vuelos actualizados
localStorage.setItem("vuelos_LATAM", JSON.stringify(vuelosLATAM));

// Reservar vuelo
function reservarVuelo(indice) {
  const usuario = JSON.parse(localStorage.getItem("usuarioActivo"));
  if (!usuario) {
    alert("⚠️ Debes iniciar sesión para reservar.");
    window.location.href = "../index.html";
    return;
  }

  const vuelo = vuelosLATAM[indice];

  if (vuelo.asientos <= 0) {
    alert("❌ No hay asientos disponibles.");
    return;
  }

  vuelo.asientos -= 1;
  document.getElementById(`asientos-${indice}`).textContent = vuelo.asientos;

  // Actualizar localStorage
  localStorage.setItem("vuelos_LATAM", JSON.stringify(vuelosLATAM));

  // Crear reserva
  const reserva = {
    aerolinea: "LATAM",
    usuario: `${usuario.nombre} ${usuario.apellido}`,
    celular: usuario.celular,
    destino: vuelo.destino,
    hora: vuelo.hora,
    precio: vuelo.precio,
    fechaReserva: new Date().toLocaleString(),
  };

  const reservasLATAM = JSON.parse(localStorage.getItem("reservas_LATAM")) || [];
  reservasLATAM.push(reserva);
  localStorage.setItem("reservas_LATAM", JSON.stringify(reservasLATAM));

  alert(`✅ Reserva realizada con éxito para ${vuelo.destino}.`);
}
