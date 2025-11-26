document.getElementById('registroForm').addEventListener('submit', e => {
  e.preventDefault();

  const nombre = document.getElementById('nombre').value.trim();
  const apellido = document.getElementById('apellido').value.trim();
  const email = document.getElementById('email').value.trim();
  const celular = document.getElementById('celular').value.trim();
  const password = document.getElementById('password').value.trim();
  const pago = document.querySelector('input[name="pago"]:checked')?.value;

  if (!pago) {
    alert('⚠️ Selecciona un método de pago');
    return;
  }

  if (!/^[0-9]{9}$/.test(celular)) {
    alert('⚠️ Ingresa un número de celular válido (9 dígitos)');
    return;
  }

  const nuevoUsuario = { nombre, apellido, email, celular, password, pago };

  const usuarios = JSON.parse(localStorage.getItem('usuariosFlySync')) || [];
  const existe = usuarios.find(u => u.email === email);

  if (existe) {
    alert('❌ Ya existe una cuenta con este correo');
    return;
  }

  usuarios.push(nuevoUsuario);
  localStorage.setItem('usuariosFlySync', JSON.stringify(usuarios));

  alert('✅ Registro exitoso. Ahora puedes iniciar sesión.');
  window.location.href = '../index.html';
});
