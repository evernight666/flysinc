function volverAInicio() {
  window.location.href = "aerolineas.html";
}

// Vuelos disponibles de Sky Airline
const vuelosSky = [
  { destino: "Trujillo", hora: "07:15 AM", precio: 280, asientos: 18 },
  { destino: "Arequipa", hora: "10:00 AM", precio: 300, asientos: 20 },
  { destino: "Cusco", hora: "02:00 PM", precio: 340, asientos: 10 },
  { destino: "Lima", hora: "06:30 PM", precio: 290, asientos: 12 },
];

// Mostrar vuelos
const contenedor = document.getElementById("listaVuelos");
vuelosSky.forEach((vuelo, i) => {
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

  const vuelo = vuelosSky[indice];
  if (vuelo.asientos <= 0) {
    alert("❌ No hay asientos disponibles.");
    return;
  }

  vuelo.asientos -= 1;
  document.getElementById(`asientos-${indice}`).textContent = vuelo.asientos;

  const reserva = {
    aerolinea: "Sky Airline",
    usuario: `${usuario.nombre} ${usuario.apellido}`,
    celular: usuario.celular,
    destino: vuelo.destino,
    hora: vuelo.hora,
    precio: vuelo.precio,
    fechaReserva: new Date().toLocaleString(),
  };

  const reservasSky = JSON.parse(localStorage.getItem("reservas_Sky")) || [];
  reservasSky.push(reserva);
  localStorage.setItem("reservas_Sky", JSON.stringify(reservasSky));

  alert(`✅ Reserva realizada con éxito para ${vuelo.destino}.`);
}
