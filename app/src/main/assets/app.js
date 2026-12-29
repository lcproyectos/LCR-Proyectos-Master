window.onload = function() {
  renderAppUI();
  var hoy = new Date();
  var dd = String(hoy.getDate()).padStart(2, '0');
  var mm = String(hoy.getMonth() + 1).padStart(2, '0');
  document.getElementById('tFecha').value = dd + '/' + mm + '/' + hoy.getFullYear();
  generarPlantillaTurno();
  setInterval(function() {
    document.getElementById('clock').innerText = new Date().toLocaleString('es-CL');
  }, 1000);
};

function generarPlantillaTurno() {
  var tipo = document.getElementById('tTipo').value;
  var jornada = document.getElementById('tJornada').value;
  var empresa = document.getElementById('tEmpresa').value;
  var guardia = document.getElementById('tGuardia').value;
  var fecha = document.getElementById('tFecha').value;
  var hora = document.getElementById('tHora').value;
  var novedades = document.getElementById('tNovedades').value;
  var obs = document.getElementById('tObs').value;

  var esIngreso = tipo === 'INGRESO';
  var etHora = esIngreso ? 'HORA DE INGRESO' : 'HORA DE ENTREGA';
  var s1Tit = esIngreso ? '1. RECEPCIÓN DEL SERVICIO' : '1. ENTREGA DEL SERVICIO';
  var s1Txt = esIngreso
    ? 'Se da inicio al turno ' + jornada.toLowerCase() + ', recibiendo el servicio y tomando conocimiento de las novedades registradas en el Libro de Novedades y de las instrucciones correspondientes.'
    : 'Se da término al turno ' + jornada.toLowerCase() + ', haciendo entrega conforme del servicio y dejando constancia de las novedades en el Libro de Novedades.';
  var s2Int = esIngreso
    ? 'Se realiza inspección visual inicial de las dependencias, verificando:'
    : 'Se realiza inspección visual final de las dependencias al cierre del turno, verificando:';
  var s3Tit = esIngreso ? '3. NOVEDADES AL MOMENTO DEL INGRESO' : '3. NOVEDADES DURANTE EL TURNO';
  var s4Txt = esIngreso
    ? 'Se adjuntan registros fotográficos correspondientes al estado de las instalaciones al momento de recibir el servicio.'
    : 'Se adjuntan registros fotográficos correspondientes al estado de las instalaciones al finalizar el servicio.';
  var cierre = esIngreso
    ? '*SE DEJA CONSTANCIA DEL INICIO DEL SERVICIO DE VIGILANCIA ' + jornada + '.*'
    : '*SE DEJA CONSTANCIA DEL TÉRMINO Y ENTREGA CONFORME DEL SERVICIO DE VIGILANCIA ' + jornada + '.*';

  var acta = '🛡️ *' + tipo + ' DE TURNO – ' + jornada + '*\n\n' +
    '*EMPRESA:* ' + empresa + '\n' +
    '*GUARDIA GGSS:* ' + guardia + '\n' +
    '*FECHA:* ' + fecha + '\n' +
    '*' + etHora + ':* ' + hora + '\n\n' +
    '*' + s1Tit + '*\n\n' + s1Txt + '\n\n' +
    '*2. ESTADO DE LAS INSTALACIONES*\n\n' + s2Int + '\n\n' +
    '- Accesos y portones.\n- Perímetro de seguridad.\n- Oficinas y áreas administrativas.\n- Galpones y zonas de almacenamiento.\n- Iluminación y sistemas de seguridad.\n\n' +
    '*' + s3Tit + '*\n\n' + novedades + '\n\n' +
    '*4. DOCUMENTACIÓN Y RESPALDO*\n\n' + s4Txt + '\n\n' +
    '*5. OBSERVACIONES*\n\n' + obs + '\n\n' + cierre + '\n\n' +
    '🛡️ *GGSS ' + guardia + '*\nServicio de Seguridad – ' + empresa;

  document.getElementById('tActaFinal').value = acta;
}

function guardarSoloActa() {
  var tipo = document.getElementById('tTipo').value;
  document.getElementById('turnoBadge').innerText = tipo === 'INGRESO' ? 'EN TURNO' : 'CERRADO';
  addLog(tipo + ' DE TURNO', document.getElementById('tActaFinal').value);
}

function guardarYEnviarActa() {
  var tipo = document.getElementById('tTipo').value;
  var acta = document.getElementById('tActaFinal').value;
  document.getElementById('turnoBadge').innerText = tipo === 'INGRESO' ? 'EN TURNO' : 'CERRADO';
  var logs = getLogs();
  logs.unshift({ fecha: new Date().toLocaleString('es-CL'), modulo: tipo + ' DE TURNO', detalle: acta });
  localStorage.setItem('lcr_logs', JSON.stringify(logs));
  window.location.href = ('https://' + 'wa.me/?text=') + encodeURIComponent(acta);
}

function getLogs() { return JSON.parse(localStorage.getItem('lcr_logs') || '[]'); }

function addLog(modulo, detalle) {
  var logs = getLogs();
  logs.unshift({ fecha: new Date().toLocaleString('es-CL'), modulo: modulo, detalle: detalle });
  localStorage.setItem('lcr_logs', JSON.stringify(logs));
  alert('Registro guardado correctamente');
  goHome();
}

function openMod(id) {
  document.getElementById('menu').style.display = 'none';
  var panels = document.querySelectorAll('.panel');
  for (var i = 0; i < panels.length; i++) panels[i].classList.remove('active');
  document.getElementById(id).classList.add('active');
  if (id === 'm1') generarPlantillaTurno();
  if (id === 'm10') renderLogs();
}

function goHome() {
  var panels = document.querySelectorAll('.panel');
  for (var i = 0; i < panels.length; i++) panels[i].classList.remove('active');
  document.getElementById('menu').style.display = 'grid';
}

function marcarRondaGPS() {
  var punto = document.getElementById('rondaPunto').value || 'Punto General';
  var estado = document.getElementById('rondaEstado').value;
  document.getElementById('gpsStatus').innerText = 'Obteniendo coordenadas GPS...';
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      function(pos) { addLog('RONDA GPS', 'Punto: ' + punto + ' | Estado: ' + estado + ' | GPS: ' + pos.coords.latitude.toFixed(5) + ', ' + pos.coords.longitude.toFixed(5)); },
      function() { addLog('RONDA GPS', 'Punto: ' + punto + ' | Estado: ' + estado + ' | GPS: Sin señal'); },
      { timeout: 5000 }
    );
  } else {
    addLog('RONDA GPS', 'Punto: ' + punto + ' | Estado: ' + estado);
  }
}

function registrarVisita() {
  addLog('CONTROL ACCESO', document.getElementById('visitaTipo').value + ': ' + document.getElementById('visitaNombre').value + ' (' + document.getElementById('visitaId').value + ') | Motivo: ' + document.getElementById('visitaMotivo').value);
}

function previewFoto(e) {
  var file = e.target.files[0];
  if (!file) return;
  var reader = new FileReader();
  reader.onload = function(ev) {
    var imgObj = new Image();
    imgObj.onload = function() {
      var canvas = document.createElement('canvas');
      var scale = Math.min(1, 1024 / imgObj.width);
      canvas.width = imgObj.width * scale;
      canvas.height = imgObj.height * scale;
      var ctx = canvas.getContext('2d');
      ctx.drawImage(imgObj, 0, 0, canvas.width, canvas.height);
      ctx.fillStyle = 'rgba(0, 0, 0, 0.65)';
      ctx.fillRect(0, canvas.height - 46, canvas.width, 46);
      ctx.fillStyle = '#facc15';
      ctx.font = 'bold 18px sans-serif';
      ctx.fillText('LCR PROYECTOS · ACENOR | ' + new Date().toLocaleString('es-CL'), 14, canvas.height - 16);
      var preview = document.getElementById('fotoPreview');
      preview.src = canvas.toDataURL('image/jpeg', 0.85);
      preview.style.display = 'block';
    };
    imgObj.src = ev.target.result;
  };
  reader.readAsDataURL(file);
}

function guardarFotoLog() {
  addLog('EVIDENCIA FOTO', (document.getElementById('fotoDesc').value || 'Evidencia fotográfica capturada') + ' (Imagen respaldada)');
}

function registrarNovedad() {
  addLog('NOVEDAD [' + document.getElementById('novNivel').value + ']', document.getElementById('novTexto').value);
}

function registrarActivo() {
  addLog('ACTIVOS (' + document.getElementById('activoAccion').value + ')', document.getElementById('activoItem').value + ' -> Resp: ' + document.getElementById('activoResp').value);
}

function guardarChecklist() {
  var items = [
    document.getElementById('chk1').checked ? 'Accesos OK' : 'Accesos FALLA',
    document.getElementById('chk2').checked ? 'Perímetro OK' : 'Perímetro FALLA',
    document.getElementById('chk3').checked ? 'Oficinas OK' : 'Oficinas FALLA',
    document.getElementById('chk4').checked ? 'Galpones OK' : 'Galpones FALLA',
    document.getElementById('chk5').checked ? 'Iluminación OK' : 'Iluminación FALLA'
  ];
  addLog('CHECKLIST PUESTO', items.join(' | '));
}

function registrarCustodia() {
  addLog('CUSTODIA EVIDENCIA', 'Elemento: ' + document.getElementById('custItem').value + ' | Lugar: ' + document.getElementById('custLugar').value + ' | Entregado a: ' + document.getElementById('custDestino').value);
}

function renderLogs() {
  var logs = getLogs();
  var cont = document.getElementById('historialList');
  if (logs.length === 0) { cont.innerHTML = 'No hay registros guardados aún.'; return; }
  var out = '';
  for (var i = 0; i < logs.length; i++) {
    out += '<div class="log-item"><div class="log-time">' + logs[i].fecha + ' · ' + logs[i].modulo + '</div><div style="white-space:pre-line;">' + logs[i].detalle + '</div></div>';
  }
  cont.innerHTML = out;
}

function enviarWhatsApp() {
  var logs = getLogs();
  if (logs.length === 0) return alert('No hay registros para enviar.');
  var texto = '*BITÁCORA OPERATIVA - ACENOR (LCR PROYECTOS)*\n\n';
  for (var i = logs.length - 1; i >= 0; i--) {
    texto += '• *[' + logs[i].fecha + '] ' + logs[i].modulo + ':*\n' + logs[i].detalle + '\n\n';
  }
  window.location.href = ('https://' + 'wa.me/?text=') + encodeURIComponent(texto);
}

function exportarCSV() {
  var logs = getLogs();
  if (logs.length === 0) return alert('No hay datos para exportar.');
  var csv = 'Fecha,Modulo,Detalle\n';
  for (var i = 0; i < logs.length; i++) {
    csv += '"' + logs[i].fecha + '","' + logs[i].modulo + '","' + logs[i].detalle.replace(/"/g, '""') + '"\n';
  }
  var a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8;' }));
  a.download = 'Auditoria_ACENOR_' + new Date().toISOString().slice(0,10) + '.csv';
  a.click();
}

function borrarHistorial() {
  if (confirm('¿Seguro que deseas borrar todos los registros de este turno?')) {
    localStorage.removeItem('lcr_logs');
    renderLogs();
  }
}
