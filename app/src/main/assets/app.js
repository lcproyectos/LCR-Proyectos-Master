setInterval(() => {
  document.getElementById('clock').innerText = new Date().toLocaleString('es-CL');
}, 1000);

function getLogs() {
  return JSON.parse(localStorage.getItem('lcr_logs') || '[]');
}

function addLog(modulo, detalle) {
  const logs = getLogs();
  const fecha = new Date().toLocaleString('es-CL');
  logs.unshift({ fecha, modulo, detalle });
  localStorage.setItem('lcr_logs', JSON.stringify(logs));
  alert('Registro guardado correctamente');
  goHome();
}

function openMod(id) {
  document.getElementById('menu').style.display = 'none';
  document.querySelectorAll('.panel').forEach(p => p.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  if (id === 'm10') renderLogs();
}

function goHome() {
  document.querySelectorAll('.panel').forEach(p => p.classList.remove('active'));
  document.getElementById('menu').style.display = 'grid';
}

function saveTurno(tipo) {
  const g = document.getElementById('guardiaName').value || 'No indicado';
  const p = document.getElementById('puestoName').value || 'No indicado';
  const o = document.getElementById('turnoObs').value || 'Sin observaciones';
  document.getElementById('turnoBadge').innerText = tipo === 'INICIO DE TURNO' ? 'EN TURNO' : 'CERRADO';
  addLog(tipo, `Guardia: ${g} | Puesto: ${p} | Obs: ${o}`);
}

function marcarRondaGPS() {
  const punto = document.getElementById('rondaPunto').value || 'Punto General';
  const estado = document.getElementById('rondaEstado').value;
  document.getElementById('gpsStatus').innerText = 'Obteniendo coordenadas GPS...';
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      pos => {
        const coords = `${pos.coords.latitude.toFixed(5)}, ${pos.coords.longitude.toFixed(5)}`;
        addLog('RONDA GPS', `Punto: ${punto} | Estado: ${estado} | GPS: ${coords}`);
      },
      err => {
        addLog('RONDA GPS', `Punto: ${punto} | Estado: ${estado} | GPS: Sin señal`);
      },
      { timeout: 5000 }
    );
  } else {
    addLog('RONDA GPS', `Punto: ${punto} | Estado: ${estado}`);
  }
}

function registrarVisita() {
  const t = document.getElementById('visitaTipo').value;
  const n = document.getElementById('visitaNombre').value;
  const id = document.getElementById('visitaId').value;
  const m = document.getElementById('visitaMotivo').value;
  addLog('CONTROL ACCESO', `${t}: ${n} (${id}) | Motivo: ${m}`);
}

function previewFoto(e) {
  const file = e.target.files[0];
  if (file) {
    const img = document.getElementById('fotoPreview');
    img.src = URL.createObjectURL(file);
    img.style.display = 'block';
  }
}

function guardarFotoLog() {
  const desc = document.getElementById('fotoDesc').value || 'Evidencia fotográfica capturada';
  addLog('EVIDENCIA FOTO', `${desc} (Imagen respaldada en dispositivo)`);
}

function registrarNovedad() {
  const nivel = document.getElementById('novNivel').value;
  const txt = document.getElementById('novTexto').value;
  addLog(`NOVEDAD [${nivel}]`, txt);
}

function registrarActivo() {
  const acc = document.getElementById('activoAccion').value;
  const item = document.getElementById('activoItem').value;
  const resp = document.getElementById('activoResp').value;
  addLog(`ACTIVOS (${acc})`, `${item} -> Responsable: ${resp}`);
}

function guardarChecklist() {
  const items = [
    document.getElementById('chk1').checked ? 'Perímetro OK' : 'Perímetro FALLA',
    document.getElementById('chk2').checked ? 'CCTV OK' : 'CCTV FALLA',
    document.getElementById('chk3').checked ? 'Iluminación OK' : 'Iluminación FALLA',
    document.getElementById('chk4').checked ? 'Accesos OK' : 'Accesos FALLA',
    document.getElementById('chk5').checked ? 'Equipos OK' : 'Equipos FALLA'
  ];
  addLog('CHECKLIST PUESTO', items.join(' | '));
}

function registrarCustodia() {
  const i = document.getElementById('custItem').value;
  const l = document.getElementById('custLugar').value;
  const d = document.getElementById('custDestino').value;
  addLog('CUSTODIA EVIDENCIA', `Elemento: ${i} | Hallado en: ${l} | Entregado a: ${d}`);
}

function renderLogs() {
  const logs = getLogs();
  const cont = document.getElementById('historialList');
  if (logs.length === 0) {
    cont.innerHTML = 'No hay registros guardados aún.';
    return;
  }
  cont.innerHTML = logs.map(l => `<div class="log-item"><div class="log-time">${l.fecha} · ${l.modulo}</div><div>${l.detalle}</div></div>`).join('');
}

function enviarWhatsApp() {
  const logs = getLogs();
  if (logs.length === 0) return alert('No hay registros para enviar.');
  let texto = "*INFORME OPERATIVO - LCR PROYECTOS*%0A%0A";
  logs.slice().reverse().forEach(l => {
    texto += `• *[${l.fecha}] ${l.modulo}:* ${l.detalle}%0A`;
  });
  const baseUrl = "https://" + "wa.me/?text=";
  window.location.href = baseUrl + texto;
}

function exportarCSV() {
  const logs = getLogs();
  if (logs.length === 0) return alert('No hay datos para exportar.');
  let csv = "Fecha,Modulo,Detalle\n";
  logs.forEach(l => {
    csv += `"${l.fecha}","${l.modulo}","${l.detalle.replace(/"/g, '""')}"\n`;
  });
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `Auditoria_LCR_${new Date().toISOString().slice(0,10)}.csv`;
  a.click();
}

function borrarHistorial() {
  if (confirm('¿Seguro que deseas borrar todos los registros de este turno?')) {
    localStorage.removeItem('lcr_logs');
    renderLogs();
  }
}
