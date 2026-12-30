// Private read-only Dashboard web app. Only deploy to yourself.
const WORKBOOK_ID = '166YZ-RTlPoDNtiez-SMKDrKZ8LvfX4k1xDeVoB_-YtQ';
function doGet() {
  return HtmlService.createHtmlOutputFromFile('Dashboard')
    .setTitle('Daily Business Dashboard')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}
function readDashboardSheet(id, gid) {
  if (id !== WORKBOOK_ID || !/^\d+$/.test(String(gid))) {
    throw new Error('Only the configured workbook is allowed.');
  }
  const meta = Sheets.Spreadsheets.get(WORKBOOK_ID, {
    fields: 'sheets(properties(sheetId,title))'
  });
  const tab = (meta.sheets || []).find(s => String(s.properties.sheetId) === String(gid));
  if (!tab) throw new Error('Worksheet tab not found. Check the gid.');
  const range = "'" + tab.properties.title.replace(/'/g, "''") + "'";
  const response = Sheets.Spreadsheets.Values.get(WORKBOOK_ID, range, {
    valueRenderOption: 'FORMATTED_VALUE', majorDimension: 'ROWS'
  });
  return {rows: response.values || []};
}
