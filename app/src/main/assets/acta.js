function getHtmlModulo1() {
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
    ? `Se da inicio al turno ${jornada.toLowerCase()}, recibiendo el servicio y tomando conocimiento de las novedades registradas en el Libro de Novedades y de las instrucciones correspondientes.`
    : `Se da término al turno ${jornada.toLowerCase()}, haciendo entrega conforme del servicio y dejando constancia de las novedades en el Libro de Novedades.`;
  const sec2Intro = esIngreso
    ? 'Se realiza inspección visual inicial de las dependencias, verificando:'
    : 'Se realiza inspección visual final de las dependencias al cierre del turno, verificando:';
  const sec3Titulo = esIngreso ? '3. NOVEDADES AL MOMENTO DEL INGRESO' : '3. NOVEDADES DURANTE EL TURNO';
  const sec4Texto = esIngreso
    ? 'Se adjuntan registros fotográficos correspondientes al estado de las instalaciones al momento de recibir el servicio.'
    : 'Se adjuntan registros fotográficos correspondientes al estado de las instalaciones al finalizar el servicio.';
  const cierreConstancia = esIngreso
    ? `*SE DEJA CONSTANCIA DEL INICIO DEL SERVICIO DE VIGILANCIA ${jornada}.*`
    : `*SE DEJA CONSTANCIA DEL TÉRMINO Y ENTREGA CONFORME DEL SERVICIO DE VIGILANCIA ${jornada}.*`;

  document.getElementById('tActaFinal').value = `🛡️ *${tipo} DE TURNO – ${jornada}*

*EMPRESA:* ${empresa}
*GUARDIA GGSS:* ${guardia}
*FECHA:* ${fecha}
*${etiquetaHora}:* ${hora}

*${sec1Titulo}*

${sec1Texto}

*2. ESTADO DE LAS INSTALACIONES*

${sec2Intro}

- Accesos y portones.
- Perímetro de seguridad.
- Oficinas y áreas administrativas.
- Galpones y zonas de almacenamiento.
- Iluminación y sistemas de seguridad.

*${sec3Titulo}*

${novedades}

*4. DOCUMENTACIÓN Y RESPALDO*

${sec4Texto}

*5. OBSERVACIONES*

${obs}

${cierreConstancia}

🛡️ *GGSS ${guardia}*
Servicio de Seguridad – ${empresa}`;
}

function guardarSoloActa() {
  const tipo = document.getElementById('tTipo').value;
  const acta = document.getElementById('tActaFinal').value;
  document.getElementById('turnoBadge').innerText = tipo === 'INGRESO' ? 'EN TURNO' : 'CERRADO';
  addLog(`${tipo} DE TURNO`, acta);
}

function guardarYEnviarActa() {
  const tipo = document.getElementById('tTipo').value;
  const acta = document.getElementById('tActaFinal').value;
  document.getElementById('turnoBadge').innerText = tipo === 'INGRESO' ? 'EN TURNO' : 'CERRADO';

  const logs = getLogs();
  const fecha = new Date().toLocaleString('es-CL');
  logs.unshift({ fecha, modulo: `${tipo} DE TURNO`, detalle: acta });
  localStorage.setItem('lcr_logs', JSON.stringify(logs));

  const baseUrl = "https://" + "wa.me/?text=";
  window.location.href = baseUrl + encodeURIComponent(acta);
}
