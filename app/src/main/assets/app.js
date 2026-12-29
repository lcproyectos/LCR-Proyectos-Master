document.addEventListener('DOMContentLoaded', () => {
  const root = document.getElementById('appRoot');
  root.innerHTML = buildMenu() + buildMod1() + buildMod2to5() + buildMod6to10();

  const hoy = new Date();
  const dd = String(hoy.getDate()).padStart(2, '0');
  const mm = String(hoy.getMonth() + 1).padStart(2, '0');
  document.getElementById('tFecha').value = `${dd}/${mm}/${hoy.getFullYear()}`;
  generarPlantillaTurno();

  setInterval(() => {
    document.getElementById('clock').innerText = new Date().toLocaleString('es-CL');
  }, 1000);
});

function buildMenu() {
  const mods = [
    ['m1', '🛡️', '1. Control de Turno', 'Acta oficial editable'],
    ['m2', '📍', '2. Rondas GPS', 'Marcaje de puntos y ruta'],
    ['m3', '🚗', '3. Visitas y Vehículos', 'Control de acceso y patentes'],
    ['m4', '📷', '4. Reporte Fotográfico', 'Evidencia con fecha y hora'],
    ['m5', '⚠️', '5. Novedades / Incidentes', 'Bitácora operativa'],
    ['m6', '🔑', '6. Activos y Llaves', 'Entrega de radios y llaves'],
    ['m7', '📋', '7. Inspección Puesto', 'Checklist de instalación'],
    ['m8', '🚨', '8. Protocolo Emergencia', 'Guía rápida y contactos'],
    ['m9', '🔒', '9. Custodia Evidencia', 'Cadena de custodia'],
    ['m10', '📊', '10. Auditoría y Envío', 'Resumen WhatsApp / CSV']
  ];
  return `<div id="menu" class="grid">${mods.map(m =>
    `<button class="mod-btn" onclick="openMod('${m[0]}')"><span class="mod-icon">${m[1]}</span><span class="mod-title">${m[2]}</span><span class="mod-desc">${m[3]}</span></button>`
  ).join('')}</div>`;
}

function buildMod1() {
  return `
  <div id="m1" class="panel">
    <button class="back-btn" onclick="goHome()">← Volver al Panel</button>
    <h3>1. Acta Oficial de Turno (Editable)</h3>
    <label>Tipo de Acta</label>
    <select id="tTipo" onchange="generarPlantillaTurno()">
      <option value="INGRESO">INGRESO DE TURNO</option>
      <option value="ENTREGA / CIERRE">ENTREGA / CIERRE DE TURNO</option>
    </select>
    <label>Jornada</label>
    <select id="tJornada" onchange="generarPlantillaTurno()">
      <option value="NOCTURNO">NOCTURNO (19:00 HRS.)</option>
      <option value="DIURNO">DIURNO (07:00 HRS.)</option>
    </select>
    <label>Empresa / Instalación</label>
    <input type="text" id="tEmpresa" value="ACENOR" oninput="generarPlantillaTurno()">
    <label>Guardia GGSS</label>
    <input type="text" id="tGuardia" value="Luis Cabrera Ramírez" oninput="generarPlantillaTurno()">
    <label>Fecha y Hora</label>
    <div style="display:flex; gap:8px;">
      <input type="text" id="tFecha" oninput="generarPlantillaTurno()">
      <input type="text" id="tHora" value="19:00 HRS." oninput="generarPlantillaTurno()">
    </div>
    <label>3. Novedades al momento del ingreso / entrega</label>
    <textarea id="tNovedades" rows="2" oninput="generarPlantillaTurno()">Sin novedades.</textarea>
    <label>5. Observaciones</label>
    <textarea id="tObs" rows="2" oninput="generarPlantillaTurno()">Sin observaciones pendientes.</textarea>
    <label>Vista Previa del Acta (Edita cualquier línea libremente)</label>
    <textarea id="tActaFinal" rows="16" style="font-size:12px; line-height:1.4; background:#090d16;"></textarea>
    <button class="btn btn-success" onclick="guardarYEnviarActa()">📲 Guardar Acta y Enviar por WhatsApp</button>
    <button class="btn btn-primary" onclick="guardarSoloActa()">💾 Solo Guardar en Bitácora</button>
  </div>`;
}

function buildMod2to5() {
  return `
  <div id="m2" class="panel">
    <button class="back-btn" onclick="goHome()">← Volver al Panel</button>
    <h3>2. Control de Rondas GPS</h3>
    <label>Punto de Control / Sector</label>
    <input type="text" id="rondaPunto" placeholder="Ej: Galpones / Perímetro / Accesos">
    <label>Estado del Sector</label>
    <select id="rondaEstado">
      <option value="Sin novedad - Todo despejado">Sin novedad - Todo despejado</option>
      <option value="Puerta / Portón abierto">Puerta / Portón abierto</option>
      <option value="Luminaria apagada / Falla">Luminaria apagada / Falla</option>
      <option value="Presencia sospechosa">Presencia sospechosa</option>
    </select>
    <button class="btn btn-primary" onclick="marcarRondaGPS()">📍 Registrar Punto con GPS Actual</button>
    <div id="gpsStatus" style="font-size:12px; color:var(--accent); margin-top:8px;"></div>
  </div>

  <div id="m3" class="panel">
    <button class="back-btn" onclick="goHome()">← Volver al Panel</button>
    <h3>3. Control de Visitas y Vehículos</h3>
    <label>Tipo de Ingreso</label>
    <select id="visitaTipo">
      <option value="Peatón / Visita">Peatón / Visita</option>
      <option value="Vehículo Particular">Vehículo Particular</option>
      <option value="Camión / Proveedor">Camión / Proveedor</option>
    </select>
    <label>Nombre / Empresa</label>
    <input type="text" id="visitaNombre" placeholder="Nombre o razón social">
    <label>RUT / Documento y Patente</label>
    <input type="text" id="visitaId" placeholder="Ej: 12.345.678-9 / Patente ABCD12">
    <label>Autorizado por / Motivo</label>
    <input type="text" id="visitaMotivo" placeholder="Ej: Jefatura / Descarga materiales">
    <button class="btn btn-primary" onclick="registrarVisita()">Registrar Ingreso</button>
  </div>

  <div id="m4" class="panel">
    <button class="back-btn" onclick="goHome()">← Volver al Panel</button>
    <h3>4. Reporte Fotográfico</h3>
    <input type="file" id="inputCamara" accept="image/*" capture="environment" onchange="previewFoto(event)" style="display:none;">
    <button class="btn btn-primary" onclick="document.getElementById('inputCamara').click()">📷 Abrir Cámara / Elegir Foto</button>
    <img id="fotoPreview" style="display:none; width:100%; margin-top:10px; border-radius:8px;">
    <label>Descripción de la Evidencia</label>
    <textarea id="fotoDesc" rows="2" placeholder="Detalle de lo capturado..."></textarea>
    <button class="btn btn-success" onclick="guardarFotoLog()">Guardar en Bitácora</button>
  </div>

  <div id="m5" class="panel">
    <button class="back-btn" onclick="goHome()">← Volver al Panel</button>
    <h3>5. Libro de Novedades / Incidentes</h3>
    <label>Prioridad</label>
    <select id="novNivel">
      <option value="NORMAL">Informativa (Normal)</option>
      <option value="PREVENTIVA">Alerta Media (Preventiva)</option>
      <option value="CRÍTICA">Crítica (Emergencia / Intrusión)</option>
    </select>
    <label>Detalle del Hecho</label>
    <textarea id="novTexto" rows="3" placeholder="Relato cronológico de los hechos..."></textarea>
    <button class="btn btn-primary" onclick="registrarNovedad()">Guardar Novedad</button>
  </div>`;
}

function buildMod6to10() {
  return `
  <div id="m6" class="panel">
    <button class="back-btn" onclick="goHome()">← Volver al Panel</button>
    <h3>6. Control de Activos y Llaves</h3>
    <label>Movimiento</label>
    <select id="activoAccion"><option value="ENTREGA">Entrega</option><option value="DEVOLUCIÓN">Devolución</option></select>
    <label>Elemento (Llave / Radio / Equipo)</label>
    <input type="text" id="activoItem" placeholder="Ej: Llave Portón 2 / Radio portátil #4">
    <label>Responsable</label>
    <input type="text" id="activoResp" placeholder="Nombre de quien recibe/entrega">
    <button class="btn btn-primary" onclick="registrarActivo()">Registrar Movimiento</button>
  </div>

  <div id="m7" class="panel">
    <button class="back-btn" onclick="goHome()">← Volver al Panel</button>
    <h3>7. Checklist de Instalación</h3>
    <label><input type="checkbox" id="chk1" style="width:auto;" checked> Accesos y portones</label>
    <label><input type="checkbox" id="chk2" style="width:auto;" checked> Perímetro de seguridad</label>
    <label><input type="checkbox" id="chk3" style="width:auto;" checked> Oficinas y áreas administrativas</label>
    <label><input type="checkbox" id="chk4" style="width:auto;" checked> Galpones y zonas de almacenamiento</label>
    <label><input type="checkbox" id="chk5" style="width:auto;" checked> Iluminación y sistemas de seguridad</label>
    <button class="btn btn-success" onclick="guardarChecklist()">Guardar Inspección</button>
  </div>

  <div id="m8" class="panel">
    <button class="back-btn" onclick="goHome()">← Volver al Panel</button>
    <h3>8. Protocolo y Teléfonos de Emergencia</h3>
    <p style="font-size:13px;">1. Mantener la calma y resguardar integridad física.<br>2. Notificar de inmediato a Central y Carabineros.<br>3. Registrar hora exacta y características.</p>
    <a href="tel:133" class="btn btn-danger">📞 Llamar Carabineros (133)</a>
    <a href="tel:132" class="btn btn-primary">🚒 Llamar Bomberos (132)</a>
    <a href="tel:131" class="btn btn-success">🚑 Llamar Ambulancia (131)</a>
  </div>

  <div id="m9" class="panel">
    <button class="back-btn" onclick="goHome()">← Volver al Panel</button>
    <h3>9. Cadena de Custodia de Evidencia</h3>
    <label>Código / Descripción del Elemento</label>
    <input type="text" id="custItem" placeholder="Ej: Herramienta abandonada en cerco">
    <label>Lugar del Hallazgo</label>
    <input type="text" id="custLugar" placeholder="Sector exacto">
    <label>Entregado a (Carabineros / Supervisor)</label>
    <input type="text" id="custDestino" placeholder="Nombre / Grado / Institución">
    <button class="btn btn-primary" onclick="registrarCustodia()">Sellar Registro de Custodia</button>
  </div>

  <div id="m10" class="panel">
    <button class="back-btn" onclick="goHome()">← Volver al Panel</button>
    <h3>10. Auditoría y Envío de Informe</h3>
    <button class="btn btn-success" onclick="enviarWhatsApp()">📲 Enviar Bitácora Completa por WhatsApp</button>
    <button class="btn btn-primary" onclick="exportarCSV()">📥 Descargar Auditoría CSV</button>
    <button class="btn btn-danger" onclick="borrarHistorial()">🗑️ Limpiar Registros del Turno</button>
    <h4 style="margin-top:16px;">Historial en Memoria:</h4>
`;
}
function generarPlantillaTurno() {
const tipo = document.getElementById('tTipo').value;
const jornada = document.getElementById('tJornada').value;
const empresa = document.getElementById('tEmpresa').value;
const guardia = document.getElementById('tGuardia').value;
const fecha = document.getElementById('tFecha').value;
const hora = document.getElementById('tHora').value;
const novedades = document.getElementById('tNovedades').value;
const obs = document.getElementById('tObs').value;
const esIngreso = tipo === 'INGRESO';
const etiquetaHora = esIngreso ? 'HORA DE INGRESO' : 'HORA DE ENTREGA';
const sec1Titulo = esIngreso ? '1. RECEPCIÓN DEL SERVICIO' : '1. ENTREGA DEL SERVICIO';
const sec1Texto = esIngreso
? Se da inicio al turno ${jornada.toLowerCase()}, recibiendo el servicio y tomando conocimiento de las novedades registradas en el Libro de Novedades y de las instrucciones correspondientes.
: Se da término al turno ${jornada.toLowerCase()}, haciendo entrega conforme del servicio y dejando constancia de las novedades en el Libro de Novedades.;
const sec2Intro = esIngreso
? 'Se realiza inspección visual inicial de las dependencias, verificando:'
: 'Se realiza inspección visual final de las dependencias al cierre del turno, verificando:';
const sec3Titulo = esIngreso ? '3. NOVEDADES AL MOMENTO DEL INGRESO' : '3. NOVEDADES DURANTE EL TURNO';
const sec4Texto = esIngreso
? 'Se adjuntan registros fotográficos correspondientes al estado de las instalaciones al momento de recibir el servicio.'
: 'Se adjuntan registros fotográficos correspondientes al estado de las instalaciones al finalizar el servicio.';
const cierreConstancia = esIngreso
? *SE DEJA CONSTANCIA DEL INICIO DEL SERVICIO DE VIGILANCIA ${jornada}.*
: *SE DEJA CONSTANCIA DEL TÉRMINO Y ENTREGA CONFORME DEL SERVICIO DE VIGILANCIA ${jornada}.*;
document.getElementById('tActaFinal').value = 🛡️ *${tipo} DE TURNO – ${jornada}*\n\n*EMPRESA:* ${empresa}\n*GUARDIA GGSS:* ${guardia}\n*FECHA:* ${fecha}\n*${etiquetaHora}:* ${hora}\n\n*${sec1Titulo}*\n\n${sec1Texto}\n\n*2. ESTADO DE LAS INSTALACIONES*\n\n${sec2Intro}\n\n- Accesos y portones.\n- Perímetro de seguridad.\n- Oficinas y áreas administrativas.\n- Galpones y zonas de almacenamiento.\n- Iluminación y sistemas de seguridad.\n\n*${sec3Titulo}*\n\n${novedades}\n\n*4. DOCUMENTACIÓN Y RESPALDO*\n\n${sec4Texto}\n\n*5. OBSERVACIONES*\n\n${obs}\n\n${cierreConstancia}\n\n🛡️ *GGSS ${guardia}*\nServicio de Seguridad – ${empresa};
}
function guardarSoloActa() {
const tipo = document.getElementById('tTipo').value;
document.getElementById('turnoBadge').innerText = tipo === 'INGRESO' ? 'EN TURNO' : 'CERRADO';
addLog(${tipo} DE TURNO, document.getElementById('tActaFinal').value);
}
function guardarYEnviarActa() {
const tipo = document.getElementById('tTipo').value;
const acta = document.getElementById('tActaFinal').value;
document.getElementById('turnoBadge').innerText = tipo === 'INGRESO' ? 'EN TURNO' : 'CERRADO';
const logs = getLogs();
logs.unshift({ fecha: new Date().toLocaleString('es-CL'), modulo: ${tipo} DE TURNO, detalle: acta });
localStorage.setItem('lcr_logs', JSON.stringify(logs));
window.location.href = ("https://" + "wa.me/?text=") + encodeURIComponent(acta);
}
function getLogs() { return JSON.parse(localStorage.getItem('lcr_logs') || '[]'); }
function addLog(modulo, detalle) {
const logs = getLogs();
logs.unshift({ fecha: new Date().toLocaleString('es-CL'), modulo, detalle });
localStorage.setItem('lcr_logs', JSON.stringify(logs));
alert('Registro guardado correctamente');
goHome();
}
function openMod(id) {
document.getElementById('menu').style.display = 'none';
document.querySelectorAll('.panel').forEach(p => p.classList.remove('active'));
document.getElementById(id).classList.add('active');
if (id === 'm1') generarPlantillaTurno();
if (id === 'm10') renderLogs();
}
function goHome() {
document.querySelectorAll('.panel').forEach(p => p.classList.remove('active'));
document.getElementById('menu').style.display = 'grid';
}
function marcarRondaGPS() {
const punto = document.getElementById('rondaPunto').value || 'Punto General';
const estado = document.getElementById('rondaEstado').value;
document.getElementById('gpsStatus').innerText = 'Obteniendo coordenadas GPS...';
if (navigator.geolocation) {
navigator.geolocation.getCurrentPosition(
pos => addLog('RONDA GPS', Punto: ${punto} | Estado: ${estado} | GPS: ${pos.coords.latitude.toFixed(5)}, ${pos.coords.longitude.toFixed(5)}),
() => addLog('RONDA GPS', Punto: ${punto} | Estado: ${estado} | GPS: Sin señal),
{ timeout: 5000 }
);
} else {
addLog('RONDA GPS', Punto: ${punto} | Estado: ${estado});
}
}
function registrarVisita() {
addLog('CONTROL ACCESO', ${document.getElementById('visitaTipo').value}: ${document.getElementById('visitaNombre').value} (${document.getElementById('visitaId').value}) | Motivo: ${document.getElementById('visitaMotivo').value});
}
function previewFoto(e) {
const file = e.target.files[0];
if (!file) return;
const reader = new FileReader();
reader.onload = function(ev) {
const imgObj = new Image();
imgObj.onload = function() {
const canvas = document.createElement('canvas');
const maxW = 1024;
const scale = Math.min(1, maxW / imgObj.width);
canvas.width = imgObj.width * scale;
canvas.height = imgObj.height * scale;
const ctx = canvas.getContext('2d');
ctx.drawImage(imgObj, 0, 0, canvas.width, canvas.height);
ctx.fillStyle = 'rgba(0, 0, 0, 0.65)';
ctx.fillRect(0, canvas.height - 46, canvas.width, 46);
ctx.fillStyle = '#facc15';
ctx.font = 'bold 18px sans-serif';
ctx.fillText(LCR PROYECTOS · ACENOR | ${new Date().toLocaleString('es-CL')}, 14, canvas.height - 16);
const preview = document.getElementById('fotoPreview');
preview.src = canvas.toDataURL('image/jpeg', 0.85);
preview.style.display = 'block';
};
imgObj.src = ev.target.result;
};
reader.readAsDataURL(file);
}
function guardarFotoLog() {
addLog('EVIDENCIA FOTO', ${document.getElementById('fotoDesc').value || 'Evidencia fotográfica capturada'} (Imagen respaldada));
}
function registrarNovedad() {
addLog(NOVEDAD [${document.getElementById('novNivel').value}], document.getElementById('novTexto').value);
}
function registrarActivo() {
addLog(ACTIVOS (${document.getElementById('activoAccion').value}), ${document.getElementById('activoItem').value} -> Resp: ${document.getElementById('activoResp').value});
}
function guardarChecklist() {
const items = [
document.getElementById('chk1').checked ? 'Accesos OK' : 'Accesos FALLA',
document.getElementById('chk2').checked ? 'Perímetro OK' : 'Perímetro FALLA',
document.getElementById('chk3').checked ? 'Oficinas OK' : 'Oficinas FALLA',
document.getElementById('chk4').checked ? 'Galpones OK' : 'Galpones FALLA',
document.getElementById('chk5').checked ? 'Iluminación OK' : 'Iluminación FALLA'
];
addLog('CHECKLIST PUESTO', items.join(' | '));
}
function registrarCustodia() {
addLog('CUSTODIA EVIDENCIA', Elemento: ${document.getElementById('custItem').value} | Lugar: ${document.getElementById('custLugar').value} | Entregado a: ${document.getElementById('custDestino').value});
}
function renderLogs() {
const logs = getLogs();
const cont = document.getElementById('historialList');
cont.innerHTML = logs.length === 0 ? 'No hay registros guardados aún.' :
logs.map(l => <div class="log-item"><div class="log-time">${l.fecha} · ${l.modulo}</div><div style="white-space:pre-line;">${l.detalle}</div></div>).join('');
}
function enviarWhatsApp() {
const logs = getLogs();
if (logs.length === 0) return alert('No hay registros para enviar.');
let texto = "BITÁCORA OPERATIVA - ACENOR (LCR PROYECTOS)\n\n";
logs.slice().reverse().forEach(l => { texto += • *[${l.fecha}] ${l.modulo}:*\n${l.detalle}\n\n; });
window.location.href = ("https://" + "wa.me/?text=") + encodeURIComponent(texto);
}
function exportarCSV() {
const logs = getLogs();
if (logs.length === 0) return alert('No hay datos para exportar.');
let csv = "Fecha,Modulo,Detalle\n" + logs.map(l => "${l.fecha}","${l.modulo}","${l.detalle.replace(/"/g, '""')}").join('\n');
const a = document.createElement('a');
a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8;' }));
a.download = Auditoria_ACENOR_${new Date().toISOString().slice(0,10)}.csv;
a.click();
}
function borrarHistorial() {
if (confirm('¿Seguro que deseas borrar todos los registros de este turno?')) {
localStorage.removeItem('lcr_logs');
renderLogs();
}
}
