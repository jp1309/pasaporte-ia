// ===== Lógica común: nivel (Explorador/Investigador) y sellos del pasaporte =====
// Todo se guarda en el navegador (localStorage). Si no está disponible, funciona sin guardar.

const Pasaporte = (() => {
  const CLAVE = "pasaporte-ia-v1";

  function leer() {
    try { return JSON.parse(localStorage.getItem(CLAVE)) || {}; }
    catch { return {}; }
  }
  function guardar(datos) {
    try { localStorage.setItem(CLAVE, JSON.stringify(datos)); } catch { /* sin guardado */ }
  }

  // Nivel actual y botones del selector
  function aplicarNivel(nivel) {
    document.body.dataset.nivel = nivel;
    document.querySelectorAll(".nivel button").forEach(b => {
      b.setAttribute("aria-pressed", String(b.dataset.nivel === nivel));
    });
    const d = leer(); d.nivel = nivel; guardar(d);
    document.dispatchEvent(new CustomEvent("nivelcambiado", { detail: nivel }));
  }
  function iniciarNivel() {
    aplicarNivel(leer().nivel || "explorador");
    document.querySelectorAll(".nivel button").forEach(b => {
      b.addEventListener("click", () => aplicarNivel(b.dataset.nivel));
    });
  }

  // Misiones y sellos
  function misionLograda(clase, mision) {
    const d = leer();
    d.misiones = d.misiones || {};
    d.misiones[clase] = d.misiones[clase] || {};
    d.misiones[clase][mision] = true;
    guardar(d);
  }
  function misiones(clase) { return (leer().misiones || {})[clase] || {}; }
  function sellar(clase) { const d = leer(); d.sellos = d.sellos || {}; d.sellos[clase] = new Date().toISOString(); guardar(d); }
  function tieneSello(clase) { return Boolean((leer().sellos || {})[clase]); }
  function reiniciar() { guardar({ nivel: leer().nivel }); }

  return { iniciarNivel, misionLograda, misiones, sellar, tieneSello, reiniciar };
})();

document.addEventListener("DOMContentLoaded", Pasaporte.iniciarNivel);

// Detección de HTML-in-Canvas (método documentado por Chrome)
function admiteHtmlEnCanvas() {
  const c = document.createElement("canvas");
  c.setAttribute("content", "drawable");
  return c.content === "drawable";
}
