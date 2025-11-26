document.getElementById("adminLoginForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const aerolinea = document.getElementById("aerolinea").value;
  const usuario = document.getElementById("usuario").value;
  const password = document.getElementById("password").value;

  // Datos de acceso simulados
  const admins = {
    LATAM: { user: "latamAdmin", pass: "1234", redirect: "latam-admin.html" },
    Sky: { user: "skyAdmin", pass: "1234", redirect: "sky-admin.html" },
    Viva: { user: "vivaAdmin", pass: "1234", redirect: "viva-admin.html" },
  };

  const admin = admins[aerolinea];

  if (admin && usuario === admin.user && password === admin.pass) {
    alert(`✅ Bienvenido, administrador de ${aerolinea}.`);
    localStorage.setItem("adminActivo", aerolinea);
    window.location.href = admin.redirect;
  } else {
    alert("❌ Credenciales incorrectas o aerolínea no seleccionada.");
  }
});
