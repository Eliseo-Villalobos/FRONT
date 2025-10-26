// --- Manejo del modal de login (funciona en cualquier página) ---
document.addEventListener('DOMContentLoaded', function() {
  const loginBtn = document.getElementById('loginBtn');
  const loginModal = document.getElementById('loginModal');
  const closeModal = document.getElementById('closeModal');

  if (loginBtn && loginModal && closeModal) {
    loginBtn.onclick = function() {
      loginModal.style.display = 'block';
    };
    closeModal.onclick = function() {
      loginModal.style.display = 'none';
    };
    window.onclick = function(event) {
      if (event.target === loginModal) {
        loginModal.style.display = 'none';
      }
    };
  }

  // --- Agregar footer con nombre y fecha ---
  const footer = document.createElement('footer');
  const fecha = new Date().toLocaleDateString('es-MX', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric'
  });
  
});

// Capturamos el formulario
const form = document.getElementById("formLogin");

// Escuchamos el evento "submit"
form.addEventListener("submit", async (e) => {
  e.preventDefault(); // evita que la página se recargue

  // Obtener los valores escritos por el usuario
  const login = document.getElementById("login").value;
  const contrasena = document.getElementById("password").value;

  try {
    const res = await fetch("http://localhost:3000/api/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ cuenta: login, contrasena: contrasena })
    });

    let data;
    try {
      data = await res.json();
    } catch (parseErr) {
      console.warn("Respuesta no JSON del servidor", parseErr);
      data = {};
    }

    if (res.ok) {
      const cuenta = data.usuario?.cuenta;
      if (cuenta) {
        //parte del localhostage
        //guardar usuario y contrasena en el localhostage
        localStorage.setItem("usuario", JSON.stringify({
          cuenta: cuenta,
          contrasena: contrasena
        }));
        Swal.fire({
          title: "¡Bienvenido!",
          text: `Acceso permitido: ${cuenta}`,
          icon: "success",
          confirmButtonText: "Continuar"
        });
        console.log("Usuario recibido:", data.usuario);

        // mostrar el nombre junto al candado
        const userNameSpan = document.getElementById('userName');
        if (userNameSpan) userNameSpan.textContent = cuenta;

        // cerrar modal automáticamente
        const loginModal = document.getElementById('loginModal');
        if (loginModal) loginModal.style.display = 'none';
      } else {
        Swal.fire({
          title: "Error inesperado",
          text: "Respuesta incompleta del servidor. No se permite el acceso.",
          icon: "warning"
        });
      }
    } else {
      Swal.fire({
        title: "Error de inicio de sesión",
        text: data?.error ?? `Error ${res.status}: ${res.statusText}`,
        icon: "error"
      });

      // limpiar los campos del formulario tras error
      document.getElementById("login").value = "";
      document.getElementById("password").value = "";
    }
  } catch (err) {
    console.error("Error al conectar con el servidor:", err);
    Swal.fire({
      title: "Error de conexión",
      text: "No se pudo conectar con el servidor",
      icon: "error"
    });
  }
});