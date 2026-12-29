function renderAppUI() {
  var h = '<div id="menu" class="grid">';
  var mods = [
    ['m1','🛡️','1. Control de Turno','Acta oficial editable'],
    ['m2','📍','2. Rondas GPS','Marcaje de puntos y ruta'],
    ['m3','🚗','3. Visitas y Vehículos','Control de acceso y patentes'],
    ['m4','📷','4. Reporte Fotográfico','Evidencia con fecha y hora'],
    ['m5','⚠️','5. Novedades / Incidentes','Bitácora operativa'],
    ['m6','🔑','6. Activos y Llaves','Entrega de radios y llaves'],
    ['m7','📋','7. Inspección Puesto','Checklist de instalación'],
    ['m8','🚨','8. Protocolo Emergencia','Guía rápida y contactos'],
    ['m9','🔒','9. Custodia Evidencia','Cadena de custodia'],
    ['m10','📊','10. Auditoría y Envío','Resumen WhatsApp / CSV']
  ];
  for (var i = 0; i < mods.length; i++) {
    h += '<button class="mod-btn" onclick="openMod(\'' + mods[i][0] + '\')"><span class="mod-icon">' + mods[i][1] + '</span><span class="mod-title">' + mods[i][2] + '</span><span class="mod-desc">' + mods[i][3] + '</span></button>';
  }
  h += '</div>';

  h += '<div id="m1" class="panel"><button class="back-btn" onclick="goHome()">← Volver al Panel</button><h3>1. Acta Oficial de Turno (Editable)</h3>' +
    '<label>Tipo de Acta</label><select id="tTipo" onchange="generarPlantillaTurno()"><option value="INGRESO">INGRESO DE TURNO</option><option value="ENTREGA / CIERRE">ENTREGA / CIERRE DE TURNO</option></select>' +
    '<label>Jornada</label><select id="tJornada" onchange="generarPlantillaTurno()"><option value="NOCTURNO">NOCTURNO (19:00 HRS.)</option><option value="DIURNO">DIURNO (07:00 HRS.)</option></select>' +
    '<label>Empresa / Instalación</label><input type="text" id="tEmpresa" value="ACENOR" oninput="generarPlantillaTurno()">' +
    '<label>Guardia GGSS</label><input type="text" id="tGuardia" value="Luis Cabrera Ramírez" oninput="generarPlantillaTurno()">' +
    '<label>Fecha y Hora</label><div style="display:flex; gap:8px;"><input type="text" id="tFecha" oninput="generarPlantillaTurno()"><input type="text" id="tHora" value="19:00 HRS." oninput="generarPlantillaTurno()"></div>' +
    '<label>3. Novedades al momento del ingreso / entrega</label><textarea id="tNovedades" rows="2" oninput="generarPlantillaTurno()">Sin novedades.</textarea>' +
    '<label>5. Observaciones</label><textarea id="tObs" rows="2" oninput="generarPlantillaTurno()">Sin observaciones pendientes.</textarea>' +
    '<label>Vista Previa del Acta (Edita cualquier línea libremente)</label><textarea id="tActaFinal" rows="15" style="font-size:12px; line-height:1.4; background:#090d16;"></textarea>' +
    '<button class="btn btn-success" onclick="guardarYEnviarActa()">📲 Guardar Acta y Enviar por WhatsApp</button>' +
    '<button class="btn btn-primary" onclick="guardarSoloActa()">💾 Solo Guardar en Bitácora</button></div>';

  h += '<div id="m2" class="panel"><button class="back-btn" onclick="goHome()">← Volver al Panel</button><h3>2. Control de Rondas GPS</h3>' +
    '<label>Punto de Control / Sector</label><input type="text" id="rondaPunto" placeholder="Ej: Galpones / Perímetro / Accesos">' +
    '<label>Estado del Sector</label><select id="rondaEstado"><option value="Sin novedad - Todo despejado">Sin novedad - Todo despejado</option><option value="Puerta / Portón abierto">Puerta / Portón abierto</option><option value="Luminaria apagada / Falla">Luminaria apagada / Falla</option><option value="Presencia sospechosa">Presencia sospechosa</option></select>' +
    '<button class="btn btn-primary" onclick="marcarRondaGPS()">📍 Registrar Punto con GPS Actual</button><div id="gpsStatus" style="font-size:12px; color:var(--accent); margin-top:8px;"></div></div>';

  h += '<div id="m3" class="panel"><button class="back-btn" onclick="goHome()">← Volver al Panel</button><h3>3. Control de Visitas y Vehículos</h3>' +
    '<label>Tipo de Ingreso</label><select id="visitaTipo"><option value="Peatón / Visita">Peatón / Visita</option><option value="Vehículo Particular">Vehículo Particular</option><option value="Camión / Proveedor">Camión / Proveedor</option></select>' +
    '<label>Nombre / Empresa</label><input type="text" id="visitaNombre" placeholder="Nombre o razón social">' +
    '<label>RUT / Documento y Patente</label><input type="text" id="visitaId" placeholder="Ej: 12.345.678-9 / Patente ABCD12">' +
    '<label>Autorizado por / Motivo</label><input type="text" id="visitaMotivo" placeholder="Ej: Jefatura / Descarga materiales">' +
    '<button class="btn btn-primary" onclick="registrarVisita()">Registrar Ingreso</button></div>';

  h += '<div id="m4" class="panel"><button class="back-btn" onclick="goHome()">← Volver al Panel</button><h3>4. Reporte Fotográfico</h3>' +
    '<input type="file" id="inputCamara" accept="image/*" capture="environment" onchange="previewFoto(event)" style="display:none;">' +
    '<button class="btn btn-primary" onclick="document.getElementById(\'inputCamara\').click()">📷 Abrir Cámara / Elegir Foto</button>' +
    '<img id="fotoPreview" style="display:none; width:100%; margin-top:10px; border-radius:8px;">' +
    '<label>Descripción de la Evidencia</label><textarea id="fotoDesc" rows="2" placeholder="Detalle de lo capturado..."></textarea>' +
    '<button class="btn btn-success" onclick="guardarFotoLog()">Guardar en Bitácora</button></div>';

  h += '<div id="m5" class="panel"><button class="back-btn" onclick="goHome()">← Volver al Panel</button><h3>5. Libro de Novedades / Incidentes</h3>' +
    '<label>Prioridad</label><select id="novNivel"><option value="NORMAL">Informativa (Normal)</option><option value="PREVENTIVA">Alerta Media (Preventiva)</option><option value="CRÍTICA">Crítica (Emergencia / Intrusión)</option></select>' +
    '<label>Detalle del Hecho</label><textarea id="novTexto" rows="3" placeholder="Relato cronológico de los hechos..."></textarea>' +
    '<button class="btn btn-primary" onclick="registrarNovedad()">Guardar Novedad</button></div>';

  h += '<div id="m6" class="panel"><button class="back-btn" onclick="goHome()">← Volver al Panel</button><h3>6. Control de Activos y Llaves</h3>' +
    '<label>Movimiento</label><select id="activoAccion"><option value="ENTREGA">Entrega</option><option value="DEVOLUCIÓN">Devolución</option></select>' +
    '<label>Elemento (Llave / Radio / Equipo)</label><input type="text" id="activoItem" placeholder="Ej: Llave Portón 2 / Radio portátil #4">' +
    '<label>Responsable</label><input type="text" id="activoResp" placeholder="Nombre de quien recibe/entrega">' +
    '<button class="btn btn-primary" onclick="registrarActivo()">Registrar Movimiento</button></div>';

  h += '<div id="m7" class="panel"><button class="back-btn" onclick="goHome()">← Volver al Panel</button><h3>7. Checklist de Instalación</h3>' +
    '<label><input type="checkbox" id="chk1" style="width:auto;" checked> Accesos y portones</label>' +
    '<label><input type="checkbox" id="chk2" style="width:auto;" checked> Perímetro de seguridad</label>' +
    '<label><input type="checkbox" id="chk3" style="width:auto;" checked> Oficinas y áreas administrativas</label>' +
    '<label><input type="checkbox" id="chk4" style="width:auto;" checked> Galpones y zonas de almacenamiento</label>' +
    '<label><input type="checkbox" id="chk5" style="width:auto;" checked> Iluminación y sistemas de seguridad</label>' +
    '<button class="btn btn-success" onclick="guardarChecklist()">Guardar Inspección</button></div>';

  h += '<div id="m8" class="panel"><button class="back-btn" onclick="goHome()">← Volver al Panel</button><h3>8. Protocolo y Teléfonos de Emergencia</h3>' +
    '<p style="font-size:13px;">1. Mantener la calma y resguardar integridad física.<br>2. Notificar de inmediato a Central y Carabineros.<br>3. Registrar hora exacta y características.</p>' +
    '<a href="tel:133" class="btn btn-danger">📞 Llamar Carabineros (133)</a><a href="tel:132" class="btn btn-primary">🚒 Llamar Bomberos (132)</a><a href="tel:131" class="btn btn-success">🚑 Llamar Ambulancia (131)</a></div>';

  h += '<div id="m9" class="panel"><button class="back-btn" onclick="goHome()">← Volver al Panel</button><h3>9. Cadena de Custodia de Evidencia</h3>' +
    '<label>Código / Descripción del Elemento</label><input type="text" id="custItem" placeholder="Ej: Herramienta abandonada en cerco">' +
    '<label>Lugar del Hallazgo</label><input type="text" id="custLugar" placeholder="Sector exacto">' +
    '<label>Entregado a (Carabineros / Supervisor)</label><input type="text" id="custDestino" placeholder="Nombre / Grado / Institución">' +
    '<button class="btn btn-primary" onclick="registrarCustodia()">Sellar Registro de Custodia</button></div>';

  h += '<div id="m10" class="panel"><button class="back-btn" onclick="goHome()">← Volver al Panel</button><h3>10. Auditoría y Envío de Informe</h3>' +
    '<button class="btn btn-success" onclick="enviarWhatsApp()">📲 Enviar Bitácora Completa por WhatsApp</button>' +
    '<button class="btn btn-primary" onclick="exportarCSV()">📥 Descargar Auditoría CSV</button>' +
    '<button class="btn btn-danger" onclick="borrarHistorial()">🗑️ Limpiar Registros del Turno</button>' +
    '<h4 style="margin-top:16px;">Historial en Memoria:</h4><div id="historialList"></div></div>';

  document.getElementById('appRoot').innerHTML = h;
}
