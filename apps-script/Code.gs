// ============================================================
// AI 互動學習單 — 學生作答記錄（Google Apps Script）
//
// 使用方式（老師操作一次即可）：
// 1. 開一份新的 Google 試算表，命名例如「AI學習單作答記錄」。
// 2. 上方選單「擴充功能 → Apps Script」，把編輯器裡原本的程式
//    全部刪掉，貼上這個檔案的全部內容，按儲存。
// 3. 右上角「部署 → 新增部署作業」，類型選「網頁應用程式」：
//      - 執行身分：我（老師的帳號）
//      - 誰可以存取：所有人
//    按部署，授權後複製產生的網頁應用程式網址（.../exec 結尾）。
// 4. 把網址貼進 GitHub 倉庫的 config.js（appsScriptUrl 引號中間）。
// 之後學生在學習單按「送出批改」，班級、座號、姓名、學習單名稱、
// 分數、作答內容與時間就會自動寫進這份試算表。
// 下載 Excel：試算表選單「檔案 → 下載 → Microsoft Excel (.xlsx)」。
// ============================================================

// 每份學習單一個工作表，工作表名稱就是學習單名稱
var HEADERS = ['班級', '座號', '姓名', '成績', '作答內容', '送出時間'];

function doPost(e) {
  try {
    var data = JSON.parse(e.postData.contents);
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sheetName = String(data.worksheet || '未命名學習單').substring(0, 100);
    var sheet = ss.getSheetByName(sheetName);
    if (!sheet) {
      sheet = ss.insertSheet(sheetName);
    }
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(HEADERS);
      sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
      sheet.setFrozenRows(1);
    }
    var when = data.submittedAt ? new Date(data.submittedAt) : new Date();
    sheet.appendRow([
      data.className || '',
      data.seat || '',
      data.studentName || '',
      data.score === '' || data.score == null ? '' : Number(data.score),
      data.answers || '',
      when
    ]);
    return ContentService
      .createTextOutput(JSON.stringify({ ok: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ ok: false, error: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

// 用瀏覽器直接打開網址時顯示這行，方便確認部署成功
function doGet() {
  return ContentService.createTextOutput('AI 學習單作答記錄服務運作中');
}
