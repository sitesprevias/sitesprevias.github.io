/* Proteção anticópia das prévias.
   - marca d'água discreta "PRÉVIA" por cima da página (não captura cliques)
   - bloqueia botão direito / toque longo, seleção de texto, arrastar imagem, copiar e atalhos de salvar/ver código
   - campos de formulário (input, textarea, select, contenteditable) continuam 100% selecionáveis e editáveis
   Não roda quando a prévia é aberta com ?portfolio. */
(function () {
  if (/[?&]portfolio\b/.test(location.search)) return;
  var doc = document.documentElement;
  if (doc.className.indexOf("previa-expirada") !== -1) return;

  var EDIT = "input,textarea,select,option,[contenteditable],[contenteditable] *";
  function editavel(el) {
    return !!(el && el.closest && el.closest(EDIT));
  }
  function alvo(e) {
    var t = e.target;
    return t && t.nodeType === 3 ? t.parentNode : t;
  }

  var s = document.createElement("style");
  s.textContent =
    "html,body{-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}" +
    "input,textarea,select,[contenteditable],[contenteditable] *{-webkit-user-select:text!important;user-select:text!important;-webkit-touch-callout:default!important}" +
    "img,svg,video,canvas{-webkit-user-drag:none;user-drag:none;-webkit-touch-callout:none}" +
    "#pv-marca{position:fixed;inset:0;z-index:2147483000;pointer-events:none;opacity:.07;" +
    "background-image:url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='260' height='200'><text x='130' y='100' text-anchor='middle' transform='rotate(-24 130 100)' font-family='Arial,sans-serif' font-size='22' font-weight='700' letter-spacing='4' fill='%23888'>PRÉVIA</text></svg>\")}";
  (document.head || doc).appendChild(s);

  function marca() {
    if (document.getElementById("pv-marca")) return;
    var m = document.createElement("div");
    m.id = "pv-marca";
    m.setAttribute("aria-hidden", "true");
    document.body.appendChild(m);
  }
  if (document.readyState !== "loading") marca();
  else document.addEventListener("DOMContentLoaded", marca);

  function bloqueia(e) {
    if (editavel(alvo(e))) return;
    e.preventDefault();
  }
  ["contextmenu", "selectstart", "dragstart", "copy", "cut"].forEach(function (ev) {
    document.addEventListener(ev, bloqueia, true);
  });

  document.addEventListener("keydown", function (e) {
    var k = (e.key || "").toLowerCase();
    var ctrl = e.ctrlKey || e.metaKey;
    var ed = editavel(document.activeElement);
    if (k === "f12") return e.preventDefault();
    if (ctrl && e.shiftKey && (k === "i" || k === "j" || k === "c")) return e.preventDefault();
    if (ctrl && (k === "u" || k === "s")) return e.preventDefault();
    if (ctrl && !ed && (k === "c" || k === "a" || k === "x")) return e.preventDefault();
  }, true);
})();
