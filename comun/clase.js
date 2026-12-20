// ===== Lógica común de las páginas de clase =====
// Diccionario con palabras tocables, misiones (chips y sello) y aviso si falta el video.
// Uso: Clase.iniciar({ clase, icono, misiones: [{ id, nombre, caja }], diccionario: { clave: { ico, t, e, i } } })

const Clase = (() => {
  let DICC = {}, CLASE = "", ICONO = "", MISIONES = [];

  // Convierte [[texto|clave]] o [[clave]] en una palabra que abre su definición
  function conTerminos(txt) {
    return txt.replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g, (_, texto, clave) => {
      const k = (clave || texto).toLowerCase();
      return DICC[k] ? `<button type="button" class="term" data-t="${k}">${texto}</button>` : texto;
    });
  }

  // Reemplaza las marcas [[…]] escritas en el HTML de la página
  function marcarTerminos() {
    const nodos = [];
    const w = document.createTreeWalker(document.querySelector("main"), NodeFilter.SHOW_TEXT);
    while (w.nextNode()) if (w.currentNode.nodeValue.includes("[[")) nodos.push(w.currentNode);
    nodos.forEach(n => {
      const tmp = document.createElement("template");
      tmp.innerHTML = conTerminos(n.nodeValue.replace(/&/g, "&amp;").replace(/</g, "&lt;"));
      n.replaceWith(tmp.content);
    });
  }

  // Ventana con la definición
  function prepararVentana() {
    document.body.insertAdjacentHTML("beforeend", `
      <dialog class="defin" id="defin">
        <div class="cab"><span class="ico" id="definIco"></span><h3 id="definTitulo"></h3></div>
        <div class="cuerpo"><p id="definExp"></p><p id="definInv" style="color:var(--suave)"></p></div>
        <div class="pie"><button class="btn" id="definCerrar">Entendido</button></div>
      </dialog>`);
    const defin = document.getElementById("defin");
    document.addEventListener("click", (e) => {
      const b = e.target.closest("[data-t]");
      if (!b || !DICC[b.dataset.t]) return;
      const d = DICC[b.dataset.t];
      document.getElementById("definIco").textContent = d.ico;
      document.getElementById("definTitulo").textContent = d.t;
      document.getElementById("definExp").textContent = d.e;
      document.getElementById("definInv").textContent = d.i ? "🔬 Más a fondo: " + d.i : "";
      defin.showModal();
    });
    document.getElementById("definCerrar").addEventListener("click", () => defin.close());
    defin.addEventListener("click", (e) => { if (e.target === defin) defin.close(); });
    const lista = document.getElementById("listaDicc");
    if (lista) Object.keys(DICC).forEach(k => lista.insertAdjacentHTML("beforeend",
      `<button type="button" data-t="${k}"><span class="ico">${DICC[k].ico}</span><strong>${DICC[k].t}</strong></button>`));
  }

  // Chips de misiones, estado de cada misión y botón del sello
  function actualizar() {
    const hechas = Pasaporte.misiones(CLASE);
    const chips = document.getElementById("chips");
    if (chips) chips.innerHTML = "";
    MISIONES.forEach((m, i) => {
      const ok = Boolean(hechas[m.id]);
      chips?.insertAdjacentHTML("beforeend", `<span class="chip ${ok ? "ok" : ""}">${ok ? "✅" : "⬜"} Misión ${i + 1}: ${m.nombre}</span>`);
      const caja = document.getElementById(m.caja);
      if (!caja) return;
      caja.classList.toggle("lograda", ok);
      caja.querySelector(".estado-mision").textContent = `Misión ${i + 1}${ok ? " · ¡Lograda!" : ""}`;
    });
    const total = MISIONES.filter(m => hechas[m.id]).length;
    const sellada = Pasaporte.tieneSello(CLASE);
    const boton = document.getElementById("botonSello");
    const sello = document.getElementById("selloClase");
    const num = CLASE.replace(/\D/g, "");
    sello.classList.toggle("puesto", sellada);
    sello.querySelector(".ico").textContent = sellada ? ICONO : "·";
    boton.disabled = sellada || total < MISIONES.length;
    boton.textContent = sellada ? "¡Pasaporte sellado!" : "Sellar mi pasaporte";
    document.getElementById("textoSello").textContent = sellada
      ? `¡Felicitaciones! Ya tienes el sello de la clase ${num}.`
      : `Misiones logradas: ${total} de ${MISIONES.length}.`;
  }

  function lograr(id) { Pasaporte.misionLograda(CLASE, id); actualizar(); }

  function iniciar(op) {
    CLASE = op.clase; ICONO = op.icono; MISIONES = op.misiones; DICC = op.diccionario || {};
    marcarTerminos();
    prepararVentana();
    const caja = document.getElementById("cajaVideo");
    const video = caja?.querySelector("video");
    if (video) {
      video.addEventListener("error", () => caja.classList.add("vacio"));
      // Si el error ocurrió antes de este punto (respuesta 404 muy rápida), marcarlo igual
      if (video.error || video.networkState === HTMLMediaElement.NETWORK_NO_SOURCE) caja.classList.add("vacio");
    }
    document.getElementById("botonSello").addEventListener("click", () => { Pasaporte.sellar(CLASE); actualizar(); });
    actualizar();
  }

  return { iniciar, lograr, conTerminos };
})();
