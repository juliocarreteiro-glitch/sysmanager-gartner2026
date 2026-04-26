/**
 * SysManager · Gartner DA 2026 · Google Apps Script
 * ─────────────────────────────────────────────────────────────────
 * INSTRUÇÕES DE DEPLOY:
 * 1. Acesse script.google.com e crie um novo projeto
 * 2. Cole este código substituindo o conteúdo existente
 * 3. Substitua SHEET_ID abaixo pelo ID do seu Google Sheet
 * 4. Clique em Implantar → Nova implantação
 *    - Tipo: Aplicativo Web
 *    - Executar como: Eu (sua conta)
 *    - Quem tem acesso: Qualquer pessoa, mesmo anônima
 * 5. Copie o URL gerado e cole em app.js (variável APPS_SCRIPT_URL)
 * ─────────────────────────────────────────────────────────────────
 */

const SHEET_ID = ''COLE_SEU_ID_AQUI''; // ← Substitua aqui

const HEADERS = [
  'Timestamp', 'Nome', 'Email', 'Telefone', 'Empresa', 'Cargo', 'Setor', 'Setor_Interno',
  'P1_Realidade', 'P2_Obstáculo', 'P3_ROI', 'P4_Papel', 'P5_Orçamento',
  'P6_Urgência', 'P7_Temas', 'P8_Timeline', 'P9_ProximoPasso', 'P10_Visao',
  'BANT_Score', 'BANT_Class', 'Solução_Rec'
];

function doPost(e) {
  try {
    const ss = SpreadsheetApp.openById(SHEET_ID);
    const sheet = ss.getActiveSheet();

    // Ensure headers on row 1
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(HEADERS);
      // Style headers
      const headerRange = sheet.getRange(1, 1, 1, HEADERS.length);
      headerRange.setFontWeight('bold');
      headerRange.setBackground('#0066b3');
      headerRange.setFontColor('#ffffff');
      sheet.setFrozenRows(1);
    }

    const data = JSON.parse(e.postData.contents);

    const row = [
      data.timestamp     || new Date().toISOString(),
      data.nome          || '',
      data.email         || '',
      data.telefone      || '',
      data.empresa       || '',
      data.cargo         || '',
      data.setor         || '',
      data.setor_interno || '',
      data.p1         || '',
      data.p2         || '',
      data.p3         || '',
      data.p4         || '',
      data.p5         || '',
      data.p6         || '',
      data.p7         || '',
      data.p8         || '',
      data.p9         || '',
      data.p10        || '',
      data.bant_score !== undefined ? data.bant_score : '',
      data.bant_class || '',
      data.solucao_rec || ''
    ];

    sheet.appendRow(row);

    // Auto-resize columns on first entry (optional)
    if (sheet.getLastRow() === 2) {
      sheet.autoResizeColumns(1, HEADERS.length);
    }

    return ContentService
      .createTextOutput(JSON.stringify({ status: 'ok', row: sheet.getLastRow() }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ status: 'error', message: err.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

// Helper: GET for testing connectivity
function doGet(e) {
  return ContentService
    .createTextOutput(JSON.stringify({ status: 'ok', message: 'SysManager Gartner DA 2026 - Endpoint ativo' }))
    .setMimeType(ContentService.MimeType.JSON);
}
