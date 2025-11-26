function volverAInicio() {
  window.location.href = "aerolineas.html";
}

// Vuelos disponibles de Viva Air
const vuelosViva = [
  { destino: "Lima", hora: "09:00 AM", precio: 250, asientos: 25 },
  { destino: "Chiclayo", hora: "12:30 PM", precio: 270, asientos: 14 },
  { destino: "Cusco", hora: "05:15 PM", precio: 310, asientos: 10 },
  { destino: "Tacna", hora: "08:45 PM", precio: 280, asientos: 8 },
];

// Mostrar vuelos
const contenedor = document.getElementById("listaVuelos");
vuelosViva.forEach((vuelo, i) => {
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

function reservarVuelo(indice) {
  const usuario = JSON.parse(localStorage.getItem("usuarioActivo"));
  if (!usuario) {
    alert("⚠️ Debes iniciar sesión para reservar.");
    window.location.href = "../index.html";
    return;
  }

  const vuelo = vuelosViva[indice];
  if (vuelo.asientos <= 0) {
    alert("❌ No hay asientos disponibles.");
    return;
  }

  vuelo.asientos -= 1;
  document.getElementById(`asientos-${indice}`).textContent = vuelo.asientos;

  const reserva = {
    aerolinea: "Viva Air",
    usuario: `${usuario.nombre} ${usuario.apellido}`,
    celular: usuario.celular,
    destino: vuelo.destino,
    hora: vuelo.hora,
    precio: vuelo.precio,
    fechaReserva: new Date().toLocaleString(),
  };

  const reservasViva = JSON.parse(localStorage.getItem("reservas_Viva")) || [];
  reservasViva.push(reserva);
  localStorage.setItem("reservas_Viva", JSON.stringify(reservasViva));

  alert(`✅ Reserva realizada con éxito para ${vuelo.destino}.`);
}
