document.getElementById('loginForm').addEventListener('submit', e => {
  e.preventDefault();

  const email = document.getElementById('email').value.trim();
  const password = document.getElementById('password').value.trim();

  const usuarios = JSON.parse(localStorage.getItem('usuariosFlySync')) || [];
  
  const usuarioEncontrado = usuarios.find(u => u.email === email && u.password === password);

  if (usuarioEncontrado) {
    alert(`✅ Bienvenido, ${usuarioEncontrado.nombre}`);
    localStorage.setItem('usuarioActivo', JSON.stringify(usuarioEncontrado));
    window.location.href = 'aerolineas/aerolineas.html';
  } else {
    alert('❌ Usuario o contraseña incorrectos');
  }
});
