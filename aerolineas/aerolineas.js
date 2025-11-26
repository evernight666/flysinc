function seleccionarAerolínea(nombre) {
  localStorage.setItem("aerolineaSeleccionada", nombre);

  if (nombre === "LATAM") {
    window.location.href = "latam.html";
  } else if (nombre === "Sky Airline") {
    window.location.href = "sky.html";
  } else if (nombre === "Viva Air") {
    window.location.href = "viva.html";
  }
}

function cerrarSesion() {
  localStorage.removeItem("usuarioActivo");
  alert("👋 Sesión cerrada correctamente");
  window.location.href = "../index.html";
}
