function doPost(e) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  var dados = JSON.parse(e.postData.contents);

  // Grava uma nova linha com Data atual, nome e email recebidos do Python
  sheet.appendRow([new Date(), dados.nome, dados.email]);

  return ContentService.createTextOutput("Sucesso")
    .setMimeType(ContentService.MimeType.TEXT);
}

function doGet(e) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  var linhas = sheet.getDataRange().getValues();

  // Se só tiver o cabeçalho (ou estiver vazia), retorna lista vazia
  if (linhas.length <= 1) {
    return ContentService.createTextOutput(JSON.stringify([]))
      .setMimeType(ContentService.MimeType.JSON);
  }

  var cabecalhos = linhas[0]; // ["Data", "Nome", "Email"]
  var resultado = [];

  for (var i = 1; i < linhas.length; i++) {
    var objeto = {};
    for (var j = 0; j < cabecalhos.length; j++) {
      objeto[cabecalhos[j]] = linhas[i][j];
    }
    resultado.push(objeto);
  }

  return ContentService.createTextOutput(JSON.stringify(resultado))
    .setMimeType(ContentService.MimeType.JSON);
}
