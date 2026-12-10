// ===== Lógica común: sellos y misiones del pasaporte =====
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
  function reiniciar() { guardar({}); }

  return { misionLograda, misiones, sellar, tieneSello, reiniciar };
})();

// Detección de HTML-in-Canvas (método documentado por Chrome)
function admiteHtmlEnCanvas() {
  const c = document.createElement("canvas");
  c.setAttribute("content", "drawable");
  return c.content === "drawable";
}
