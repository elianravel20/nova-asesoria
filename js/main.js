// ===== WhatsApp (datos de la ficha) =====
// Número: solo dígitos, con código de país, sin espacios ni signos.
const NUMERO_WHATSAPP = "00000000000";
const MENSAJE_WHATSAPP = "Hola, quiero más información.";

const enlaceWhatsApp = "https://wa.me/" + NUMERO_WHATSAPP + "?text=" + encodeURIComponent(MENSAJE_WHATSAPP);

document.querySelectorAll("[data-whatsapp]").forEach(function (enlace) {
  enlace.href = enlaceWhatsApp;
  enlace.target = "_blank";
  enlace.rel = "noopener";
});

// Menú en celular
const botonMenu = document.querySelector(".menu-boton");
const menu = document.getElementById("menu");

function cerrarMenu() {
  menu.classList.remove("abierto");
  botonMenu.setAttribute("aria-expanded", "false");
  botonMenu.setAttribute("aria-label", "Abrir menú");
}

botonMenu.addEventListener("click", function () {
  const abierto = menu.classList.toggle("abierto");
  botonMenu.setAttribute("aria-expanded", abierto);
  botonMenu.setAttribute("aria-label", abierto ? "Cerrar menú" : "Abrir menú");
});

menu.querySelectorAll("a").forEach(function (enlace) {
  enlace.addEventListener("click", cerrarMenu);
});

// Año actual en el pie de página
document.getElementById("anio").textContent = new Date().getFullYear();
