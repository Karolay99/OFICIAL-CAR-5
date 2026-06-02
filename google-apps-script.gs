// ============================================================
//  GOOGLE APPS SCRIPT - CAR-5 Lubricadora
//  Instrucciones:
//  1. Abre tu Google Sheet
//  2. Ve a Extensiones > Apps Script
//  3. Borra todo el código existente y pega este
//  4. Haz clic en "Implementar" > "Nueva implementación"
//  5. Tipo: Aplicación web
//     Ejecutar como: Yo
//     Acceso: Cualquier persona
//  6. Copia la URL y pégala en js/config.js
// ============================================================

function doPost(e) {
  try {
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();

    // Crear encabezados si la hoja está vacía
    if (sheet.getLastRow() === 0) {
      sheet.appendRow([
        'Fecha', 'Placa', 'Modelo', 'Cliente', 'Telefono', 'Kilometraje',
        'Motor_Ultimo', 'Motor_Proximo', 'Motor_Marca', 'Motor_Viscosidad', 'Motor_Cantidad',
        'Caja_Ultimo', 'Caja_Proximo', 'Caja_Marca', 'Caja_Cantidad',
        'Corona_Ultimo', 'Corona_Proximo', 'Corona_Marca', 'Corona_Cantidad',
        'Hid_Ultimo', 'Hid_Proximo', 'Hid_Marca', 'Hid_Cantidad'
      ]);
    }

    const p = e.parameter;

    sheet.appendRow([
      p.fecha        || '',
      p.placa        || '',
      p.modelo       || '',
      p.cliente      || '',
      p.telefono     || '',
      p.km           || '',
      p.motor_ult    || '',
      p.motor_prox   || '',
      p.motor_marca  || '',
      p.motor_vis    || '',
      p.motor_cant   || '',
      p.caja_ult     || '',
      p.caja_prox    || '',
      p.caja_marca   || '',
      p.caja_cant    || '',
      p.corona_ult   || '',
      p.corona_prox  || '',
      p.corona_marca || '',
      p.corona_cant  || '',
      p.hid_ult      || '',
      p.hid_prox     || '',
      p.hid_marca    || '',
      p.hid_cant     || '',
    ]);

    return ContentService
      .createTextOutput(JSON.stringify({ status: 'ok', message: 'Registro guardado' }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ status: 'error', message: err.message }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet(e) {
  return ContentService
    .createTextOutput(JSON.stringify({ status: 'ok', message: 'CAR-5 API activa' }))
    .setMimeType(ContentService.MimeType.JSON);
}
