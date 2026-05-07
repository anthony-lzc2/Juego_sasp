// js\script.js

// Casos del juego
const casos = [
  {
    id: 1,
    esCorrecto: true,
    expediente: `<p><strong>Proyecto:</strong> Planta de reciclaje de plásticos</p>
<p><strong>Normas:</strong> ISO 14001 y gestión de residuos</p>
<p><strong>Impacto ambiental:</strong> Bajo, emisiones controladas</p>
<p><strong>Observaciones:</strong> Trazabilidad completa de residuos y plan anual de mejora.</p>`,
    einf: `<div class="bloqueEINF">
<p>La empresa informa consumo energético, emisiones y volumen de residuos reciclados.</p>
<p>Se observa reducción del 10% en residuos enviados a vertedero respecto al año anterior.</p>
</div>`,
    cert: `<div class="bloqueEINF">
<p>ISO 14001 vigente.</p>
<p>Auditoría externa favorable y plan de acción actualizado.</p>
</div>`
  },
  {
    id: 2,
    esCorrecto: true,
    expediente: `<p><strong>Proyecto:</strong> Ampliación de planta de tratamiento de aguas</p>
<p><strong>Normas:</strong> ISO 14001, control de vertidos</p>
<p><strong>Impacto ambiental:</strong> Medio con mitigación activa</p>
<p><strong>Observaciones:</strong> Cumple límites legales de descarga.</p>`,
    einf: `<div class="bloqueEINF">
<p>Se reportan indicadores de agua tratada, consumo eléctrico y calidad del efluente.</p>
<p>Incluye medidas de mejora para reducir consumo químico.</p>
</div>`,
    cert: `<div class="bloqueEINF">
<p>EMAS registrado.</p>
<p>Declaración ambiental publicada y verificada.</p>
</div>`
  },
  {
    id: 3,
    esCorrecto: true,
    expediente: `<p><strong>Proyecto:</strong> Centro logístico con paneles solares</p>
<p><strong>Normas:</strong> ISO 14001 e ISO 50001</p>
<p><strong>Impacto ambiental:</strong> Bajo</p>
<p><strong>Observaciones:</strong> Sustitución parcial de energía de red por renovable.</p>`,
    einf: `<div class="bloqueEINF">
<p>El informe detalla reducción del consumo energético y optimización de rutas de transporte.</p>
<p>Se incluyen metas para disminuir emisiones en los próximos 2 años.</p>
</div>`,
    cert: `<div class="bloqueEINF">
<p>ISO 50001 vigente.</p>
<p>Sistema de gestión energética implementado y auditado.</p>
</div>`
  },
  {
    id: 4,
    esCorrecto: true,
    expediente: `<p><strong>Proyecto:</strong> Planta de biodigestión de residuos orgánicos</p>
<p><strong>Normas:</strong> ISO 14001, gestión de residuos</p>
<p><strong>Impacto ambiental:</strong> Bajo</p>
<p><strong>Observaciones:</strong> Valorización de residuos y control de olores.</p>`,
    einf: `<div class="bloqueEINF">
<p>Se reporta volumen tratado, emisiones y reutilización de subproductos.</p>
<p>El plan ambiental incluye controles mensuales y mantenimiento preventivo.</p>
</div>`,
    cert: `<div class="bloqueEINF">
<p>Certificación de Huella de Carbono verificada (alcance 1 y 2).</p>
<p>Metodología documentada y validada por tercero independiente.</p>
</div>`
  },
  {
    id: 5,
    esCorrecto: true,
    expediente: `<p><strong>Proyecto:</strong> Instalación de techos verdes en complejo industrial</p>
<p><strong>Normas:</strong> ISO 14001 y plan de biodiversidad urbana</p>
<p><strong>Impacto ambiental:</strong> Muy bajo</p>
<p><strong>Observaciones:</strong> Mejora del aislamiento térmico y reducción de escorrentía.</p>`,
    einf: `<div class="bloqueEINF">
<p>El informe presenta indicadores de ahorro energético y gestión de agua de lluvia.</p>
<p>Incluye seguimiento de especies vegetales y mantenimiento trimestral.</p>
</div>`,
    cert: `<div class="bloqueEINF">
<p>Sello Residuo Cero Industrial (vigente).</p>
<p>Revisión anual con cumplimiento de objetivos de reciclaje.</p>
</div>`
  },
  {
    id: 6,
    esCorrecto: false,
    expediente: `<p><strong>Proyecto:</strong> Modernización de fábrica de envases</p>
<p><strong>Normas:</strong> ISO 14001 declarada</p>
<p><strong>Impacto ambiental:</strong> Medio</p>
<p><strong>Observaciones:</strong> Pendiente de revisión externa.</p>`,
    einf: `<div class="bloqueEINF">
<p>Se informan emisiones y residuos, pero sin anexar evidencias de auditoría.</p>
<p>No se presentan datos comparativos del año anterior.</p>
</div>`,
    cert: `<div class="bloqueEINF">
<p>ISO 99999 de Invisibilidad de Emisiones.</p>
<p>Promete eliminar toda contaminación sin medición técnica.</p>
</div>`
  },
  {
    id: 7,
    esCorrecto: false,
    expediente: `<p><strong>Proyecto:</strong> Ampliación de planta química</p>
<p><strong>Normas:</strong> Requiere certificación ambiental vigente</p>
<p><strong>Impacto ambiental:</strong> Medio-alto</p>
<p><strong>Observaciones:</strong> Operación condicionada a certificado válido.</p>`,
    einf: `<div class="bloqueEINF">
<p>Incluye indicadores de emisiones y consumo energético.</p>
<p>Se reconoce necesidad de controles adicionales de vertido.</p>
</div>`,
    cert: null
  },
  {
    id: 8,
    esCorrecto: false,
    expediente: `<p><strong>Proyecto:</strong> Planta de tratamiento de residuos industriales</p>
<p><strong>Normas:</strong> ISO 14001</p>
<p><strong>Impacto ambiental:</strong> "Negativo cero absoluto en 24 horas"</p>
<p><strong>Observaciones:</strong> Afirma descontaminar aire y agua sin tecnología instalada.</p>`,
    einf: `<div class="bloqueEINF">
<p>El informe asegura reducir 100% de emisiones en un día sin explicar método.</p>
<p>No adjunta controles, muestras ni registros.</p>
</div>`,
    cert: `<div class="bloqueEINF">
<p>Certificado Oficial de Contaminar sin Límite.</p>
<p>Documento no válido y contrario a normativa ambiental.</p>
</div>`
  },
  {
    id: 9,
    esCorrecto: false,
    expediente: `<p><strong>Proyecto:</strong> Planta solar industrial</p>
<p><strong>Normas:</strong> ISO 14001 y cero uso de combustibles fósiles</p>
<p><strong>Impacto ambiental:</strong> Bajo</p>
<p><strong>Observaciones:</strong> Operación eléctrica limpia.</p>`,
    einf: `<div class="bloqueEINF">
<p>El informe confirma uso diario de carbón como fuente principal de energía.</p>
<p>Las emisiones superan límites internos definidos por la propia empresa.</p>
</div>`,
    cert: `<div class="bloqueEINF">
<p>ISO 14001 vencida hace 3 años.</p>
<p>No hay renovación ni auditoría reciente.</p>
</div>`
  },
  {
    id: 10,
    esCorrecto: false,
    expediente: `<p><strong>Proyecto:</strong> Centro de distribución alimentaria</p>
<p><strong>Normas:</strong> Requiere certificación ambiental auditada</p>
<p><strong>Impacto ambiental:</strong> Medio</p>
<p><strong>Observaciones:</strong> Debe demostrar control de residuos y consumo.</p>`,
    einf: `<div class="bloqueEINF">
<p>Se presentan métricas incompletas y sin firma del responsable ambiental.</p>
<p>No existe evidencia de verificación independiente.</p>
</div>`,
    cert: `<div class="bloqueEINF">
<p>Sello Verde Exprés: aprobado sin auditoría.</p>
<p>Certificación inválida por ausencia de revisión técnica.</p>
</div>`
  }
];

// DOM Elements
const papel = document.getElementById('papel');
const contenido = papel.querySelector('.contenidoPapel');
const sombra = document.getElementById('sombraPersona');
const hueco = document.getElementById('hueco');
const folio = document.getElementById('folio');
const escritorio = document.getElementById('escritorio');
const ventana = document.getElementById('ventana');
const marcador = document.getElementById('marcador');
const siguienteBtn = document.getElementById('siguiente');
const selloApto = document.getElementById('selloApto');
const selloNoApto = document.getElementById('selloNoApto');
const papelEINF = document.getElementById('papelEINF');
const contenidoEINF = papelEINF.querySelector('.contenidoPapel');
const papelCERT = document.getElementById('papelCERT');
const contenidoCERT = papelCERT.querySelector('.contenidoPapel');
const bocadilloTexto = document.getElementById('bocadilloTexto');
const modalErrorFondo = document.getElementById('modalErrorFondo');
const modalErrorTitulo = document.getElementById('modalErrorTitulo');
const modalErrorPuntos = document.getElementById('modalErrorPuntos');
const modalErrorDetalle = document.getElementById('modalErrorDetalle');
const modalErrorAceptar = document.getElementById('modalErrorAceptar');
const contadorCasos = document.getElementById('contadorCasos');
const TOTAL_CASOS = 10;
const fadeFinal = document.getElementById('fadeFinal');
const finTurnoTexto = document.getElementById('finTurnoTexto');
const resultadoFinal = document.getElementById('resultadoFinal');
const resultadoPuntos = document.getElementById('resultadoPuntos');
const btnReiniciar = document.getElementById('btnReiniciar');
const menuInicial = document.getElementById('menuInicial');
const btnJugar = document.getElementById('btnJugar');
const btnTutorial = document.getElementById('btnTutorial');
const tutorialHint = document.getElementById('tutorialHint');
const tutorialHintPapeles = document.getElementById('tutorialHintPapeles');
const tutorialHintNormas = document.getElementById('tutorialHintNormas');
const tutorialHintSellos = document.getElementById('tutorialHintSellos');
const tutorialHintSelloRojo = document.getElementById('tutorialHintSelloRojo');
const tutorialHintFinal = document.getElementById('tutorialHintFinal');
const btnVolverMenuTutorial = document.getElementById('btnVolverMenuTutorial');
const temporizador = document.getElementById('temporizador');
const resultadoTiempo = document.getElementById('resultadoTiempo');
const btnPausa = document.getElementById('btnPausa');
const menuPausa = document.getElementById('menuPausa');
const btnReanudar = document.getElementById('btnReanudar');
const btnMenuDesdePausa = document.getElementById('btnMenuDesdePausa');

// Game State
let animFrame;
let puntos = 0;
let sombraEnMovimiento = false;
let sombraVisible = false;
let zActual = 10;
let ultimoCaso = -1;
let casoActual = null;
let lastSelloId = null;
let casosMarcados = 0;
let casoYaEvaluado = false;
let juegoTerminado = false;
let secuenciaFinalIniciada = false;
let rondaListaParaSellar = false;
let inicioEnCurso = false;
let yaMostroHintNormas = false;
let timerHintSellos = null;
let yaMostroHintSellos = false;
let enTutorial = false;
let tiempoInicio = null;
let intervaloTemporizador = null;
let tiempoFinalMs = 0;
let enPausa = false;

// Utility Functions
function mostrarBocadillo(texto) {
  bocadilloTexto.textContent = texto;
  bocadilloTexto.style.display = 'flex';
}

function ocultarBocadillo() {
  bocadilloTexto.style.display = 'none';
}

function obtenerCasoAleatorioSinRepetir() {
  let idx;
  do {
    idx = Math.floor(Math.random() * casos.length);
  } while (idx === ultimoCaso && casos.length > 1);
  ultimoCaso = idx;
  return casos[idx];
}

function pausarJuego() {
  if (enPausa || juegoTerminado || menuInicial.style.display !== 'none') return;
  enPausa = true;
  menuPausa.style.display = 'flex';
  detenerTemporizador();
}

function reanudarJuego() {
  if (!enPausa) return;
  enPausa = false;
  menuPausa.style.display = 'none';
  if (!enTutorial && !juegoTerminado) {
    iniciarTemporizador();
  }
}

function formatearTiempo(ms) {
  const totalSegundos = Math.floor(ms / 1000);
  const minutos = Math.floor(totalSegundos / 60);
  const segundos = totalSegundos % 60;
  return `${String(minutos).padStart(2, '0')}:${String(segundos).padStart(2, '0')}`;
}

function iniciarTemporizador() {
  if (intervaloTemporizador) return;
  tiempoInicio = Date.now();
  intervaloTemporizador = setInterval(() => {
    const transcurrido = Date.now() - tiempoInicio;
    temporizador.textContent = `Tiempo: ${formatearTiempo(transcurrido)}`;
  }, 1000);
}

function detenerTemporizador() {
  if (intervaloTemporizador) {
    clearInterval(intervaloTemporizador);
    intervaloTemporizador = null;
  }
}

function resetearTemporizador() {
  detenerTemporizador();
  tiempoInicio = null;
  temporizador.textContent = 'Tiempo: 00:00';
}

function actualizarEstadoSiguiente() {
  const bloquear = sombraEnMovimiento || sombraVisible;
  siguienteBtn.disabled = bloquear;
  siguienteBtn.classList.toggle('bloqueado', bloquear);
}

function evaluarSello(idSello) {
  lastSelloId = idSello;
  const pusoApto = idSello === 'selloApto';
  const casoEsCorrecto = casoActual && casoActual.esCorrecto === true;
  const acierto = (pusoApto && casoEsCorrecto) || (!pusoApto && !casoEsCorrecto);

  if (!casoYaEvaluado) {
    casoYaEvaluado = true;
    casosMarcados += 1;
    contadorCasos.textContent = `Casos: ${casosMarcados}/${TOTAL_CASOS}`;
  }

  if (acierto) {
    puntos += 10;
    marcador.textContent = `Puntos: ${puntos}`;
    return;
  }

  puntos -= 10;
  marcador.textContent = `Puntos: ${puntos}`;
  mostrarError(obtenerRazonExactaDeError());
}

function obtenerRazonExactaDeError() {
  const pusoApto = lastSelloId === 'selloApto';
  const casoCorrecto = casoActual && casoActual.esCorrecto === true;

  if (casoCorrecto && !pusoApto) {
    return 'Este caso era correcto. Como los documentos eran coherentes, debías marcar APTO.';
  }

  if (!casoCorrecto && pusoApto) {
    switch (casoActual.id) {
      case 6:
        return 'Este caso era incorrecto porque la certificación es falsa.';
      case 7:
        return 'Este caso era incorrecto porque faltaba la certificación.';
      case 8:
        return 'Este caso era incorrecto porque hay información falsa o absurda en los documentos.';
      case 9:
        return 'Este caso era incorrecto porque hay contradicciones claras entre expediente, EINF y certificación.';
      case 10:
        return 'Este caso era incorrecto porque la certificación indica aprobación sin auditoría.';
      default:
        return 'Este caso era incorrecto porque no cumple criterios de coherencia ambiental.';
    }
  }

  return 'Tu decisión no coincide con la validez del caso.';
}

function mostrarError(razon) {
  modalErrorTitulo.textContent = 'INCORRECTO';
  modalErrorPuntos.textContent = 'Has perdido 10 puntos (-10 puntos).';
  modalErrorDetalle.textContent = razon;
  modalErrorFondo.style.display = 'flex';
}

function cerrarError() {
  modalErrorFondo.style.display = 'none';
}

// Animation Functions
function animarSombra(callback) {
  const startX = -300;
  const huecoRect = hueco.getBoundingClientRect();
  const ventanaRect = ventana.getBoundingClientRect();
  const ventanaInnerLeft = ventanaRect.left + ventana.clientLeft;
  const centroHuecoEnVentana = (huecoRect.left - ventanaInnerLeft) + (huecoRect.width / 2);
  const SOMBRA_OFFSET_X = 0;
  const endX = centroHuecoEnVentana - (sombra.offsetWidth / 2) + SOMBRA_OFFSET_X;

  let left = startX;
  const velocidad = 4;

  sombraVisible = true;
  sombraEnMovimiento = true;
  actualizarEstadoSiguiente();

  function step() {
    if (enPausa) {
      requestAnimationFrame(step);
      return;
    }
    const progreso = (left - startX) / (endX - startX);
    const top = 50 + Math.sin(progreso * Math.PI * 10) * 15;
    sombra.style.left = left + 'px';
    sombra.style.top = top + 'px';

    if (left < endX) {
      left += velocidad;
      animFrame = requestAnimationFrame(step);
    } else {
      sombra.style.left = endX + 'px';
      sombraEnMovimiento = false;
      actualizarEstadoSiguiente();
      setTimeout(callback, 1000);
    }
  }
  step();
}

function animarPapel() {
  const rect = hueco.getBoundingClientRect();
  const escRect = document.getElementById('escenario').getBoundingClientRect();
  const startTop = rect.top - escRect.top + 2;
  const startLeft = rect.left - escRect.left + (rect.width / 2) - (papel.offsetWidth / 2);

  papel.style.transition = 'none';
  papel.style.top = startTop + 'px';
  papel.style.left = startLeft + 'px';
  papel.style.opacity = 0;

  contenido.innerHTML = casoActual.expediente;

  const sellosPrevios = papel.querySelectorAll('.marcaSello');
  sellosPrevios.forEach(s => s.remove());

  papel.style.transition = 'top 0.7s cubic-bezier(0.25,0.46,0.45,0.94), opacity 0.5s ease-in';
  papel.style.opacity = 1;
  setTimeout(() => { papel.style.top = '420px'; }, 50);
}

function animarEINF() {
  const rect = hueco.getBoundingClientRect();
  const esc = document.getElementById('escenario').getBoundingClientRect();
  contenidoEINF.innerHTML = casoActual.einf;

  const startTop = rect.top - esc.top + 2;
  const startLeft = rect.left - esc.left + (rect.width / 2) - (papelEINF.offsetWidth / 2);
  papelEINF.style.transition = 'none';
  papelEINF.style.top = startTop + 'px';
  papelEINF.style.left = startLeft + 'px';
  papelEINF.style.opacity = 0;

  requestAnimationFrame(() => {
    papelEINF.style.transition = 'top 0.7s cubic-bezier(0.25,0.46,0.45,0.94), opacity 0.5s ease-in';
    papelEINF.style.opacity = 1;
    papelEINF.style.top = '420px';
  });
}

function animarCERT() {
  if (!casoActual || !casoActual.cert) {
    papelCERT.style.opacity = 0;
    papelCERT.style.pointerEvents = 'none';
    return;
  }

  papelCERT.style.pointerEvents = 'auto';

  const rect = hueco.getBoundingClientRect();
  const esc = document.getElementById('escenario').getBoundingClientRect();

  const startTop = rect.top - esc.top + 2;
  const startLeft = rect.left - esc.left + (rect.width / 2) - (papelCERT.offsetWidth / 2);

  contenidoCERT.innerHTML = casoActual.cert;

  papelCERT.style.transition = 'none';
  papelCERT.style.top = startTop + 'px';
  papelCERT.style.left = startLeft + 'px';
  papelCERT.style.opacity = 0;

  requestAnimationFrame(() => {
    papelCERT.style.transition = 'top 0.7s cubic-bezier(0.25,0.46,0.45,0.94), opacity 0.5s ease-in';
    papelCERT.style.opacity = 1;
    papelCERT.style.top = '420px';
  });
}

function iniciarAnimacion(mostrarTextoSiguiente = true) {
  if (enPausa || juegoTerminado || inicioEnCurso || sombraEnMovimiento || sombraVisible || menuInicial.style.display !== 'none') return;

  inicioEnCurso = true;
  rondaListaParaSellar = false;
  siguienteBtn.disabled = true;
  siguienteBtn.classList.add('bloqueado');

  casoActual = obtenerCasoAleatorioSinRepetir();
  if (mostrarTextoSiguiente) {
    mostrarBocadillo('¡Siguiente...!');
  } else {
    ocultarBocadillo();
  }

  casoYaEvaluado = false;
  cancelAnimationFrame(animFrame);
  sombra.style.left = '-300px';
  sombra.style.top = '50px';

  papelEINF.style.opacity = 0;
  papelEINF.style.top = '360px';
  papelCERT.style.opacity = 0;
  papelCERT.style.top = '360px';
  papelCERT.style.pointerEvents = 'none';

  setTimeout(() => {
    ocultarBocadillo();
    siguienteBtn.disabled = false;
    siguienteBtn.classList.remove('bloqueado');

    animarSombra(() => {
      animarPapel();
      setTimeout(animarEINF, 600);
      setTimeout(animarCERT, 1100);

      if (enTutorial && tutorialHint.style.display === 'none' && !yaMostroHintNormas) {
        tutorialHintPapeles.style.display = 'block';
      }

      setTimeout(() => {
        rondaListaParaSellar = true;
        inicioEnCurso = false;
      }, 1300);
    });
  }, 2500);
}

function moverSombraSegunSello(direccion = 1) {
  let startX = parseFloat(sombra.style.left);
  if (Number.isNaN(startX)) startX = sombra.getBoundingClientRect().left;
  const endX = direccion > 0 ? window.innerWidth : -sombra.offsetWidth;
  let left = startX;
  const velocidad = 4;

  sombraEnMovimiento = true;
  actualizarEstadoSiguiente();

  function step() {
    if (enPausa) {
      requestAnimationFrame(step);
      return;
    }

    const progreso = Math.abs(left - startX) / Math.abs(endX - startX);
    const top = 50 + Math.sin(progreso * Math.PI * 10) * 15;
    sombra.style.top = top + 'px';
    sombra.style.left = left + 'px';

    if ((direccion > 0 && left < endX) || (direccion < 0 && left > endX)) {
      left += direccion * velocidad;
      requestAnimationFrame(step);
    } else {
      sombra.style.left = endX + 'px';
      sombraEnMovimiento = false;
      sombraVisible = false;
      actualizarEstadoSiguiente();

      if (casosMarcados >= TOTAL_CASOS) {
        iniciarSecuenciaFinal();
      }
    }
  }

  step();
}

function iniciarSecuenciaFinal() {
  if (secuenciaFinalIniciada) return;
  secuenciaFinalIniciada = true;
  juegoTerminado = true;
  detenerTemporizador();
  tiempoFinalMs = tiempoInicio ? (Date.now() - tiempoInicio) : 0;

  siguienteBtn.disabled = true;
  siguienteBtn.classList.add('bloqueado');
  selloApto.style.pointerEvents = 'none';
  selloNoApto.style.pointerEvents = 'none';

  setTimeout(() => {
    fadeFinal.style.opacity = '1';

    setTimeout(() => {
      mostrarFinalTurno();
    }, 2200);
  }, 2000);
}

function mostrarFinalTurno() {
  setTimeout(() => {
    finTurnoTexto.classList.add('visible');

    setTimeout(() => {
      finTurnoTexto.classList.add('bajar');

      setTimeout(() => {
        resultadoTiempo.textContent = `Tiempo: ${formatearTiempo(tiempoFinalMs)}`;
        resultadoPuntos.textContent = `${puntos} puntos`;
        resultadoFinal.classList.add('visible');

        setTimeout(() => {
          btnReiniciar.classList.add('visible');
        }, 1500);
      }, 700);
    }, 1200);
  }, 2000);
}

function reiniciarJuego() {
  enPausa = false;
  menuPausa.style.display = 'none';
  tiempoFinalMs = 0;
  resultadoTiempo.textContent = 'Tiempo: 00:00';
  resetearTemporizador();

  puntos = 0;
  casosMarcados = 0;
  casoYaEvaluado = false;
  juegoTerminado = false;
  secuenciaFinalIniciada = false;
  rondaListaParaSellar = false;
  inicioEnCurso = false;
  sombraEnMovimiento = false;
  sombraVisible = false;
  ultimoCaso = -1;
  casoActual = null;
  lastSelloId = null;

  marcador.textContent = 'Puntos: 0';
  contadorCasos.textContent = `Casos: 0/${TOTAL_CASOS}`;
  bocadilloTexto.style.display = 'none';
  modalErrorFondo.style.display = 'none';

  sombra.style.left = '-300px';
  sombra.style.top = '50px';

  papel.style.opacity = 0;
  papel.style.top = '360px';
  papelEINF.style.opacity = 0;
  papelEINF.style.top = '360px';
  papelCERT.style.opacity = 0;
  papelCERT.style.top = '360px';
  papelCERT.style.pointerEvents = 'none';

  papel.querySelectorAll('.marcaSello').forEach(m => m.remove());

  fadeFinal.style.opacity = 0;
  finTurnoTexto.classList.remove('visible', 'bajar');
  resultadoFinal.classList.remove('visible');
  btnReiniciar.classList.remove('visible');

  selloApto.style.pointerEvents = 'auto';
  selloNoApto.style.pointerEvents = 'auto';

  actualizarEstadoSiguiente();

  siguienteBtn.disabled = false;
  siguienteBtn.classList.remove('bloqueado');
}

// Draggable
function hacerArrastrable(el) {
  let offsetX = 0;
  let offsetY = 0;
  let isDragging = false;
  const esPapel = ['papel', 'papelEINF', 'papelCERT', 'folio'].includes(el.id);

  el.addEventListener('mousedown', e => {
    isDragging = true;

    if (esPapel) tutorialHintPapeles.style.display = 'none';

    const esDocumentoTutorial = ['papel', 'papelEINF', 'papelCERT'].includes(el.id);

    if (enTutorial && esDocumentoTutorial) {
      tutorialHintPapeles.style.display = 'none';

      if (!yaMostroHintNormas) {
        tutorialHintNormas.style.display = 'block';
        yaMostroHintNormas = true;

        timerHintSellos = setTimeout(() => {
          if (!yaMostroHintSellos) {
            tutorialHintNormas.style.display = 'none';
            tutorialHintSellos.style.display = 'block';
            yaMostroHintSellos = true;

            setTimeout(() => {
              tutorialHintSellos.style.display = 'none';

              setTimeout(() => {
                tutorialHintSelloRojo.style.display = 'flex';
              }, 1000);
            }, 5000);
          }
        }, 4000);
      }
    }

    zActual += 1;
    el.style.zIndex = zActual;

    const rect = el.getBoundingClientRect();
    offsetX = e.clientX - rect.left;
    offsetY = e.clientY - rect.top;
    el.style.transition = 'none';

    if (esPapel) {
      el.style.cursor = 'url("cursors/mano-abierta.cur") 6 2, grabbing';
    } else {
      el.style.cursor = 'grabbing';
    }
  });

  window.addEventListener('mousemove', e => {
    if (enPausa) return;
    if (!isDragging) return;

    const esc = escritorio.getBoundingClientRect();
    const ven = ventana.getBoundingClientRect();

    let x = e.clientX - offsetX;
    let y = e.clientY - offsetY;

    if (x < esc.left) x = esc.left;
    if (x > esc.right - el.offsetWidth) x = esc.right - el.offsetWidth;
    if (y < ven.bottom) y = ven.bottom;
    if (y > esc.bottom - el.offsetHeight) y = esc.bottom - el.offsetHeight;

    el.style.left = x + 'px';
    el.style.top = y + 'px';
  });

  window.addEventListener('mouseup', () => {
    if (enPausa) return;
    const estabaArrastrando = isDragging;

    if (isDragging) {
      if (esPapel) {
        el.style.cursor = 'url("cursors/mano-abierta.cur") 6 2, grab';
      } else {
        el.style.cursor = 'grab';
      }
    }
    isDragging = false;

    if (!estabaArrastrando || !el.classList.contains('sello')) return;

    if (
      juegoTerminado ||
      !rondaListaParaSellar ||
      casoYaEvaluado ||
      !casoActual ||
      sombraEnMovimiento ||
      parseFloat(papel.style.opacity || '0') < 0.95
    ) {
      return;
    }

    const papelRect = papel.getBoundingClientRect();
    const elRect = el.getBoundingClientRect();

    if (
      elRect.left + elRect.width / 2 > papelRect.left &&
      elRect.left + elRect.width / 2 < papelRect.right &&
      elRect.top + elRect.height / 2 > papelRect.top &&
      elRect.top + elRect.height / 2 < papelRect.bottom
    ) {
      const marca = document.createElement('div');
      marca.classList.add('marcaSello');
      marca.textContent = el.textContent;
      marca.style.left = Math.min(Math.max(elRect.left - papelRect.left, 0), papel.offsetWidth - 100) + 'px';
      marca.style.top = Math.min(Math.max(elRect.top - papelRect.top, 0), papel.offsetHeight - 50) + 'px';
      marca.classList.add(el.id === 'selloApto' ? 'apto' : 'noApto');
      papel.appendChild(marca);

      evaluarSello(el.id);

      if (enTutorial && el.id === 'selloNoApto') {
        tutorialHintSelloRojo.style.display = 'none';
        tutorialHintFinal.style.display = 'flex';
        setTimeout(() => {
          btnVolverMenuTutorial.style.display = 'block';
        }, 4000);
      }

      casoYaEvaluado = true;
      rondaListaParaSellar = false;

      const papelRect2 = papel.getBoundingClientRect();
      const huecoRect2 = hueco.getBoundingClientRect();
      let top = papelRect2.top;
      let left = papelRect2.left;

      const einfRect = papelEINF.getBoundingClientRect();
      let topEINF = einfRect.top;
      let leftEINF = einfRect.left;

      const certRect = papelCERT.getBoundingClientRect();
      let topCERT = certRect.top;
      let leftCERT = certRect.left;

      const velocidad = 4;
      const direccionSello = el.id === 'selloApto' ? 1 : -1;
      sombraEnMovimiento = true;
      actualizarEstadoSiguiente();
      const certActiva = !!(casoActual && casoActual.cert);

      function animStep() {
        if (enPausa) {
          requestAnimationFrame(animStep);
          return;
        }

        const objetivoTop = huecoRect2.top;
        const objetivoLeft = huecoRect2.left + (huecoRect2.width - papel.offsetWidth) / 2;

        const objetivoTopEINF = huecoRect2.top;
        const objetivoLeftEINF = huecoRect2.left + (huecoRect2.width - papelEINF.offsetWidth) / 2;

        const objetivoTopCERT = huecoRect2.top;
        const objetivoLeftCERT = huecoRect2.left + (huecoRect2.width - papelCERT.offsetWidth) / 2;

        const diffTop = objetivoTop - top;
        const diffLeft = objetivoLeft - left;
        if (Math.abs(diffTop) > 1) top += Math.sign(diffTop) * Math.min(velocidad, Math.abs(diffTop));
        if (Math.abs(diffLeft) > 1) left += Math.sign(diffLeft) * Math.min(velocidad, Math.abs(diffLeft));
        papel.style.top = top + 'px';
        papel.style.left = left + 'px';

        const nuevaOpacidadPapel = Math.max(0, parseFloat(papel.style.opacity || '1') - 0.02);
        papel.style.opacity = nuevaOpacidadPapel;

        const diffTopEINF = objetivoTopEINF - topEINF;
        const diffLeftEINF = objetivoLeftEINF - leftEINF;
        if (Math.abs(diffTopEINF) > 1) topEINF += Math.sign(diffTopEINF) * Math.min(velocidad, Math.abs(diffTopEINF));
        if (Math.abs(diffLeftEINF) > 1) leftEINF += Math.sign(diffLeftEINF) * Math.min(velocidad, Math.abs(diffLeftEINF));
        papelEINF.style.top = topEINF + 'px';
        papelEINF.style.left = leftEINF + 'px';

        const nuevaOpacidadEINF = Math.max(0, parseFloat(papelEINF.style.opacity || '1') - 0.02);
        papelEINF.style.opacity = nuevaOpacidadEINF;

        let certListo = true;
        if (certActiva) {
          const diffTopCERT = objetivoTopCERT - topCERT;
          const diffLeftCERT = objetivoLeftCERT - leftCERT;

          if (Math.abs(diffTopCERT) > 1) topCERT += Math.sign(diffTopCERT) * Math.min(velocidad, Math.abs(diffTopCERT));
          if (Math.abs(diffLeftCERT) > 1) leftCERT += Math.sign(diffLeftCERT) * Math.min(velocidad, Math.abs(diffLeftCERT));
          papelCERT.style.top = topCERT + 'px';
          papelCERT.style.left = leftCERT + 'px';
          const nuevaOpacidadCERT = Math.max(0, parseFloat(papelCERT.style.opacity || '1') - 0.02);
          papelCERT.style.opacity = nuevaOpacidadCERT;
          certListo =
            Math.abs(objetivoTopCERT - topCERT) <= 1 &&
            Math.abs(objetivoLeftCERT - leftCERT) <= 1 &&
            nuevaOpacidadCERT <= 0.01;
        } else {
          papelCERT.style.opacity = 0;
          papelCERT.style.pointerEvents = 'none';
          certListo = true;
        }

        const expedienteListo =
          Math.abs(objetivoTop - top) <= 1 &&
          Math.abs(objetivoLeft - left) <= 1 &&
          nuevaOpacidadPapel <= 0.01;
        const einfListo =
          Math.abs(objetivoTopEINF - topEINF) <= 1 &&
          Math.abs(objetivoLeftEINF - leftEINF) <= 1 &&
          nuevaOpacidadEINF <= 0.01;

        if (expedienteListo && einfListo && certListo) {
          moverSombraSegunSello(direccionSello);
        } else {
          requestAnimationFrame(animStep);
        }
      }

      animStep();
    }
  });
}

// Event Listeners
siguienteBtn.addEventListener('click', () => {
  tutorialHint.style.display = 'none';
  tutorialHintPapeles.style.display = 'none';
  tutorialHintNormas.style.display = 'none';
  tutorialHintSellos.style.display = 'none';
  tutorialHintSelloRojo.style.display = 'none';
  tutorialHintFinal.style.display = 'none';
  btnVolverMenuTutorial.style.display = 'none';
  iniciarAnimacion();
});

btnReiniciar.addEventListener('click', reiniciarJuego);

btnJugar.addEventListener('click', () => {
  enPausa = false;
  menuPausa.style.display = 'none';
  enTutorial = false;

  tutorialHintNormas.style.display = 'none';
  tutorialHintSellos.style.display = 'none';
  yaMostroHintNormas = false;
  yaMostroHintSellos = false;
  tutorialHint.style.display = 'none';
  tutorialHintPapeles.style.display = 'none';
  tutorialHintNormas.style.display = 'none';
  tutorialHintSellos.style.display = 'none';
  tutorialHintSelloRojo.style.display = 'none';
  tutorialHintFinal.style.display = 'none';
  btnVolverMenuTutorial.style.display = 'none';

  if (timerHintSellos) {
    clearTimeout(timerHintSellos);
    timerHintSellos = null;
  }

  menuInicial.style.display = 'none';
  resetearTemporizador();
  iniciarTemporizador();
  iniciarAnimacion(false);
});

btnTutorial.addEventListener('click', () => {
  enTutorial = true;
  resetearTemporizador();
  tutorialHintNormas.style.display = 'none';
  tutorialHintSellos.style.display = 'none';
  yaMostroHintNormas = false;
  yaMostroHintSellos = false;

  if (timerHintSellos) {
    clearTimeout(timerHintSellos);
    timerHintSellos = null;
  }

  menuInicial.style.display = 'none';
  siguienteBtn.disabled = true;
  siguienteBtn.classList.add('bloqueado');

  setTimeout(() => {
    tutorialHint.style.display = 'block';
    siguienteBtn.disabled = false;
    siguienteBtn.classList.remove('bloqueado');
  }, 2000);
});

btnVolverMenuTutorial.addEventListener('click', () => {
  enPausa = false;
  menuPausa.style.display = 'none';
  resetearTemporizador();
  menuInicial.style.display = 'flex';
  tutorialHint.style.display = 'none';
  tutorialHintPapeles.style.display = 'none';
  tutorialHintNormas.style.display = 'none';
  tutorialHintSellos.style.display = 'none';
  tutorialHintSelloRojo.style.display = 'none';
  tutorialHintFinal.style.display = 'none';
  btnVolverMenuTutorial.style.display = 'none';
});

btnPausa.addEventListener('click', pausarJuego);
btnReanudar.addEventListener('click', reanudarJuego);

btnMenuDesdePausa.addEventListener('click', () => {
  enPausa = false;
  menuPausa.style.display = 'none';
  resetearTemporizador();
  menuInicial.style.display = 'flex';
});

modalErrorAceptar.addEventListener('click', cerrarError);

// Initialize draggable elements
hacerArrastrable(papel);
hacerArrastrable(folio);
hacerArrastrable(selloApto);
hacerArrastrable(selloNoApto);
hacerArrastrable(papelEINF);
hacerArrastrable(papelCERT);

// Initial state
sombraVisible = false;
sombraEnMovimiento = false;
actualizarEstadoSiguiente();