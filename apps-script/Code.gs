// IELTS with HCT · Google Apps Script V8, attached to a private spreadsheet.
// After saving, reload the sheet and choose IELTS with HCT → Khởi tạo và xem khóa.
const TAB = 'HCT_Students'
const HEADERS = [
  'Mã',
  'Email',
  'Tên',
  'Mã mời riêng',
  'Tạo lúc',
  'Tham gia',
  'Tiến độ mới nhất',
  'Mục đã học',
]
const VALID = new Set(
  'r1-1-0 r1-1-1 q1-1-0 q1-1-1 q1-1-2 q1-1-3 q1-1-4 q1-1-5 r1-1-3 q1-1-10 q1-1-11 q1-1-6 q1-1-7 q1-1-8 q1-1-9 r1-2-0 r1-2-1 q1-2-0 q1-2-1 q1-2-2 q1-2-3 q1-2-8 q1-2-9 q1-2-4 q1-2-5 q1-2-6 q1-2-7 r1-3-0 r1-3-1 q1-3-9 q1-3-10 q1-3-0 q1-3-1 q1-3-2 q1-3-3 q1-3-4 q1-3-5 q1-3-6 q1-3-7 q1-3-8 r1-4-0 r1-4-1 q1-4-18 q1-4-19 q1-4-0 q1-4-1 q1-4-2 q1-4-3 q1-4-4 q1-4-5 q1-4-6 q1-4-7 q1-4-8 q1-4-9 q1-4-10 q1-4-11 q1-4-12 q1-4-13 q1-4-14 q1-4-15 q1-4-16 q1-4-17 r2-1-0 q2-1-0 q2-1-1 r2-1-2 q2-1-2 q2-1-3 q2-1-8 q2-1-9 q2-1-4 q2-1-5 q2-1-6 q2-1-7 r2-2-0 q2-2-0 q2-2-1 q2-2-2 q2-2-3 r2-2-2 r16-2-0 q2-2-10 q2-2-11 q16-2-0 q16-2-1 q2-2-6 q2-2-7 q2-2-8 q2-2-9 r2-3-0 r2-3-1 q2-3-11 q2-3-12 q2-3-0 q2-3-1 q2-3-2 q2-3-3 q2-3-4 r10-1-0 q10-1-0 q10-1-1 q2-3-7 q2-3-8 q2-3-9 q2-3-10 r2-4-0 q2-4-5 q2-4-6 q2-4-0 q2-4-1 q2-4-2 q2-4-3 q2-4-4 r2-5-0 q2-5-0 q2-5-1 q2-5-2 q2-5-3 q2-5-4 q2-5-5 r15-1-0 q15-1-0 q15-1-1 q2-5-12 q2-5-13 q2-5-8 q2-5-9 q2-5-10 q2-5-11 r3-1-0 r3-1-1 r3-1-2 r3-1-3 q3-1-0 q3-1-1 q3-1-2 q3-1-3 q3-1-4 q3-1-5 q3-1-6 r10-2-0 q10-2-0 q10-2-1 q3-1-13 q3-1-14 q3-1-9 q3-1-10 q3-1-11 q3-1-12 r3-2-0 q3-2-0 r3-2-2 q3-2-1 q3-2-2 q3-2-3 q3-2-4 r3-2-5 r3-2-6 q3-2-9 q3-2-10 q3-2-5 q3-2-6 q3-2-7 q3-2-8 r3-3-0 q3-3-0 r3-3-2 r3-3-3 q3-3-1 q3-3-2 r12-1-0 q3-3-9 q3-3-10 q12-1-0 q12-1-1 q3-3-5 q3-3-6 q3-3-7 q3-3-8 r3-4-0 q3-4-0 q3-4-1 r3-4-2 q3-4-2 q3-4-3 q3-4-4 q3-4-5 q3-4-6 q3-4-7 q3-4-8 r13-1-0 q3-4-15 q3-4-16 q13-1-0 q13-1-1 q3-4-11 q3-4-12 q3-4-13 q3-4-14 r3-5-0 r3-5-1 q3-5-0 r14-1-0 q14-1-0 q14-1-1 r14-2-0 q3-5-9 q3-5-10 q14-2-0 q14-2-1 q3-5-5 q3-5-6 q3-5-7 q3-5-8 r3-6-0 q3-6-0 r3-6-2 q3-6-1 r3-6-4 q3-6-2 r3-6-6 q3-6-3 r16-1-0 q3-6-12 q3-6-13 q16-1-0 q16-1-1 r17-1-0 q17-1-0 q17-1-1 q3-6-8 q3-6-9 q3-6-10 q3-6-11 r3-7-0 q3-7-13 q3-7-14 q3-7-0 q3-7-1 q3-7-2 q3-7-3 q3-7-4 q3-7-5 q3-7-6 r15-2-0 q15-2-0 q15-2-1 q3-7-9 q3-7-10 q3-7-11 q3-7-12 r4-1-0 r4-1-1 r4-1-2 r4-1-3 r4-1-4 r4-1-5 q4-1-25 q4-1-26 q4-1-0 q4-1-1 q4-1-2 q4-1-3 q4-1-4 q4-1-5 q4-1-6 q4-1-7 q4-1-8 q4-1-9 q4-1-10 q4-1-11 q4-1-12 q4-1-13 q4-1-14 q4-1-15 q4-1-16 q4-1-17 q4-1-18 r4-1-7 r11-1-0 q11-1-0 q11-1-1 q4-1-21 q4-1-22 q4-1-23 q4-1-24 r4-2-0 q4-2-0 q4-2-1 q4-2-2 q4-2-3 q4-2-4 q4-2-5 q4-2-6 r4-2-2 r11-2-0 q4-2-13 q4-2-14 q11-2-0 q11-2-1 q4-2-9 q4-2-10 q4-2-11 q4-2-12 r4-3-0 q4-3-9 q4-3-10 q4-3-0 q4-3-1 q4-3-2 q4-3-3 q4-3-4 r4-3-2 q4-3-5 q4-3-6 q4-3-7 q4-3-8 r4-4-0 q4-4-20 q4-4-21 q4-4-0 q4-4-1 q4-4-2 q4-4-3 q4-4-4 q4-4-5 q4-4-6 q4-4-7 q4-4-8 q4-4-9 q4-4-10 q4-4-11 q4-4-12 q4-4-13 q4-4-14 q4-4-15 q4-4-16 q4-4-17 q4-4-18 q4-4-19 r4-5-0 q4-5-12 q4-5-13 q4-5-0 q4-5-1 q4-5-2 q4-5-3 q4-5-4 q4-5-5 q4-5-6 q4-5-7 r4-5-2 q4-5-8 q4-5-9 q4-5-10 q4-5-11 r4-6-0 q4-6-9 q4-6-10 q4-6-0 q4-6-1 q4-6-2 q4-6-3 q4-6-4 q4-6-5 q4-6-6 q4-6-7 q4-6-8 r4-7-0 q4-7-9 q4-7-10 q4-7-0 q4-7-1 q4-7-2 q4-7-3 q4-7-4 q4-7-5 q4-7-6 q4-7-7 q4-7-8 r4-8-0 q4-8-9 q4-8-10 q4-8-0 q4-8-1 q4-8-2 q4-8-3 q4-8-4 q4-8-5 q4-8-6 q4-8-7 q4-8-8 r5-1-0 r5-1-1 r5-1-2 r5-1-3 q5-1-10 q5-1-11 q5-1-0 q5-1-1 q5-1-2 q5-1-3 q5-1-4 q5-1-5 q5-1-6 q5-1-7 q5-1-8 q5-1-9 r5-2-0 q5-2-24 q5-2-25 q5-2-0 q5-2-1 q5-2-2 q5-2-3 q5-2-4 q5-2-5 q5-2-6 q5-2-7 q5-2-8 q5-2-9 q5-2-10 q5-2-11 q5-2-12 q5-2-13 q5-2-14 q5-2-15 q5-2-16 q5-2-17 q5-2-18 q5-2-19 q5-2-20 q5-2-21 q5-2-22 q5-2-23 r5-3-0 r5-3-1 r5-3-2 q5-3-0 q5-3-1 q5-3-2 q5-3-3 q5-3-4 q5-3-5 r17-2-0 q17-2-0 q17-2-1 q5-3-12 q5-3-13 q5-3-8 q5-3-9 q5-3-10 q5-3-11 r5-4-0 q5-4-11 q5-4-12 q5-4-0 q5-4-1 q5-4-2 q5-4-3 q5-4-4 q5-4-5 q5-4-6 q5-4-7 q5-4-8 q5-4-9 q5-4-10 r6-1-0 q6-1-7 q6-1-8 q6-1-0 r10-3-0 q10-3-0 q10-3-1 q6-1-3 q6-1-4 q6-1-5 q6-1-6 r6-2-0 q6-2-8 q6-2-9 q6-2-0 q6-2-1 r11-3-0 q11-3-0 q11-3-1 q6-2-4 q6-2-5 q6-2-6 q6-2-7 r6-3-0 q6-3-0 q6-3-1 q6-3-2 r18-1-0 q6-3-8 q6-3-9 q18-1-0 q6-3-4 q6-3-5 q6-3-6 q6-3-7 r7-1-0 r7-1-1 r7-1-2 q7-1-28 q7-1-29 q7-1-0 q7-1-1 q7-1-2 q7-1-3 q7-1-4 q7-1-5 q7-1-6 q7-1-7 q7-1-8 q7-1-9 q7-1-10 q7-1-11 q7-1-12 q7-1-13 q7-1-14 q7-1-15 q7-1-16 q7-1-17 q7-1-18 q7-1-19 q7-1-20 q7-1-21 q7-1-22 q7-1-23 q7-1-24 q7-1-25 q7-1-26 q7-1-27 r7-3-0 q7-3-28 q7-3-29 q7-3-0 q7-3-1 q7-3-2 q7-3-3 q7-3-4 q7-3-5 q7-3-6 q7-3-7 q7-3-8 q7-3-9 q7-3-10 q7-3-11 q7-3-12 q7-3-13 q7-3-14 q7-3-15 q7-3-16 q7-3-17 q7-3-18 q7-3-19 q7-3-20 q7-3-21 q7-3-22 q7-3-23 q7-3-24 q7-3-25 q7-3-26 q7-3-27 r7-2-0 q7-2-0 q7-2-1 q7-2-2 q7-2-3 q7-2-4 q7-2-5 q7-2-6 r12-2-0 q7-2-13 q7-2-14 q12-2-0 q12-2-1 q7-2-9 q7-2-10 q7-2-11 q7-2-12 r7-4-0 q7-4-16 q7-4-17 q7-4-0 q7-4-1 q7-4-2 q7-4-3 q7-4-4 q7-4-5 q7-4-6 q7-4-7 q7-4-8 q7-4-9 r12-3-0 q12-3-0 q12-3-1 q7-4-12 q7-4-13 q7-4-14 q7-4-15 r8-1-0 r8-1-1 q8-1-8 q8-1-9 q8-1-0 q8-1-1 q8-1-2 q8-1-3 q8-1-4 q8-1-5 q8-1-6 q8-1-7 r8-2-0 q8-2-11 q8-2-12 q8-2-0 q8-2-1 q8-2-2 q8-2-3 q8-2-4 q8-2-5 q8-2-6 q8-2-7 q8-2-8 q8-2-9 q8-2-10 r8-3-0 q8-3-0 q8-3-1 q8-3-2 q8-3-3 q8-3-4 r8-3-3 q8-3-5 q8-3-6 r16-3-0 q8-3-13 q8-3-14 q16-3-0 q16-3-1 q8-3-9 q8-3-10 q8-3-11 q8-3-12 r8-4-0 q8-4-0 q8-4-1 q8-4-2 q8-4-3 r8-4-2 q8-4-4 q8-4-5 q8-4-6 q8-4-7 q8-4-8 q8-4-9 q8-4-10 q8-4-11 q8-4-12 q8-4-13 r14-3-0 q14-3-0 q14-3-1 r15-3-0 q8-4-22 q8-4-23 q15-3-0 q15-3-1 q8-4-18 q8-4-19 q8-4-20 q8-4-21 r9-1-0 r9-1-1 r9-1-2 r9-1-3 q9-1-0 q9-1-1 q9-1-2 q9-1-3 q9-1-4 q9-1-5 q9-1-6 q9-1-7 q9-1-8 q9-1-9 r13-2-0 q9-1-16 q9-1-17 q13-2-0 q13-2-1 q9-1-12 q9-1-13 q9-1-14 q9-1-15 r9-2-0 q9-2-0 q9-2-1 q9-2-2 q9-2-3 q9-2-8 q9-2-9 q9-2-4 q9-2-5 q9-2-6 q9-2-7 r9-3-0 q9-3-0 q9-3-1 r13-3-0 q13-3-0 q13-3-1 r18-2-0 q9-3-9 q9-3-10 q18-2-0 q9-3-5 q9-3-6 q9-3-7 q9-3-8 r9-4-0 q9-4-0 q9-4-1 q9-4-2 r17-3-0 q17-3-0 q17-3-1 r18-3-0 q9-4-10 q9-4-11 q18-3-0 q9-4-6 q9-4-7 q9-4-8 q9-4-9 r21-1-0 q21-1-0 r21-1-2 q21-1-5 q21-1-6 q21-1-1 q21-1-2 q21-1-3 q21-1-4 r21-2-0 q21-2-0 r21-2-2 q21-2-5 q21-2-6 q21-2-1 q21-2-2 q21-2-3 q21-2-4 r21-3-0 q21-3-5 q21-3-6 q21-3-0 r21-3-2 q21-3-1 q21-3-2 q21-3-3 q21-3-4 r21-4-0 q21-4-0 r21-4-2 q21-4-5 q21-4-6 q21-4-1 q21-4-2 q21-4-3 q21-4-4 r22-1-0 q22-1-0 r22-1-2 q22-1-5 q22-1-6 q22-1-1 q22-1-2 q22-1-3 q22-1-4 r22-2-0 q22-2-5 q22-2-6 q22-2-0 r22-2-2 q22-2-1 q22-2-2 q22-2-3 q22-2-4 r22-3-0 q22-3-0 r22-3-2 q22-3-5 q22-3-6 q22-3-1 q22-3-2 q22-3-3 q22-3-4 r22-4-0 q22-4-0 r22-4-2 q22-4-5 q22-4-6 q22-4-1 q22-4-2 q22-4-3 q22-4-4 r23-1-0 q23-1-0 r23-1-2 q23-1-5 q23-1-6 q23-1-1 q23-1-2 q23-1-3 q23-1-4 r23-2-0 q23-2-0 r23-2-2 q23-2-5 q23-2-6 q23-2-1 q23-2-2 q23-2-3 q23-2-4 r23-3-0 q23-3-0 r23-3-2 q23-3-5 q23-3-6 q23-3-1 q23-3-2 q23-3-3 q23-3-4 r23-4-0 q23-4-5 q23-4-6 q23-4-0 r23-4-2 q23-4-1 q23-4-2 q23-4-3 q23-4-4 r23-5-0 q23-5-5 q23-5-6 q23-5-0 r23-5-2 q23-5-1 q23-5-2 q23-5-3 q23-5-4 r24-1-0 q24-1-0 r24-1-2 q24-1-5 q24-1-6 q24-1-1 q24-1-2 q24-1-3 q24-1-4 r24-2-0 q24-2-0 r24-2-2 q24-2-5 q24-2-6 q24-2-1 q24-2-2 q24-2-3 q24-2-4 r24-3-0 q24-3-0 r24-3-2 q24-3-5 q24-3-6 q24-3-1 q24-3-2 q24-3-3 q24-3-4 r24-4-0 q24-4-0 r24-4-2 q24-4-5 q24-4-6 q24-4-1 q24-4-2 q24-4-3 q24-4-4 r24-5-0 q24-5-5 q24-5-6 q24-5-0 r24-5-2 q24-5-1 q24-5-2 q24-5-3 q24-5-4 r25-1-0 q25-1-0 r25-1-2 q25-1-5 q25-1-6 q25-1-1 q25-1-2 q25-1-3 q25-1-4 r25-2-0 q25-2-0 r25-2-2 q25-2-5 q25-2-6 q25-2-1 q25-2-2 q25-2-3 q25-2-4 r25-3-0 q25-3-0 r25-3-2 q25-3-5 q25-3-6 q25-3-1 q25-3-2 q25-3-3 q25-3-4 r25-4-0 q25-4-0 r25-4-2 q25-4-5 q25-4-6 q25-4-1 q25-4-2 q25-4-3 q25-4-4 r25-5-0 q25-5-0 r25-5-2 q25-5-5 q25-5-6 q25-5-1 q25-5-2 q25-5-3 q25-5-4 r25-6-0 q25-6-0 r25-6-2 q25-6-5 q25-6-6 q25-6-1 q25-6-2 q25-6-3 q25-6-4'.split(
    ' ',
  ),
)

function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu('IELTS with HCT')
    .addItem('Khởi tạo và xem khóa', 'setupHCT')
    .addItem('Đổi khóa quản trị', 'rotateHCT')
    .addToUi()
}

function randomKey_() {
  return (Utilities.getUuid() + Utilities.getUuid()).replace(/-/g, '')
}

function setupHCT() {
  const file = SpreadsheetApp.getActiveSpreadsheet()
  const props = PropertiesService.getScriptProperties()
  const lock = LockService.getScriptLock()
  lock.waitLock(10000)
  try {
    if (props.getProperty('HCT_FILE') && props.getProperty('HCT_FILE') !== file.getId())
      throw Error('Sai bảng tính.')
    let sheet = file.getSheetByName(TAB)
    if (!sheet) {
      sheet = file.insertSheet(TAB)
      sheet.appendRow(HEADERS)
      sheet.setFrozenRows(1)
      sheet.getRange(1, 1, 1, HEADERS.length).setBackground('#006e62').setFontColor('#ffffff')
      sheet.setColumnWidth(2, 250)
      sheet.setColumnWidth(3, 180)
      sheet.hideColumns(4)
      sheet.hideColumns(8)
    }
    checkSheet_(sheet)
    props.setProperty('HCT_FILE', file.getId())
    if (!props.getProperty('HCT_ADMIN')) props.setProperty('HCT_ADMIN', 'hct_' + randomKey_())
    SpreadsheetApp.flush()
  } finally {
    lock.releaseLock()
  }
  const key = props.getProperty('HCT_ADMIN')
  if (!/^hct_[a-f0-9]{64}$/.test(key)) throw Error('Hãy đổi khóa quản trị.')
  const box = HtmlService.createHtmlOutput(
    '<p>Chỉ dán khóa này vào trang Quản trị của IELTS with HCT. Không chia sẻ bảng tính.</p>' +
      '<textarea readonly onclick="this.select()" style="width:96%;height:60px">' +
      key +
      '</textarea>',
  )
    .setWidth(440)
    .setHeight(160)
  SpreadsheetApp.getUi().showModalDialog(box, 'Khóa quản trị riêng')
}

function rotateHCT() {
  const ui = SpreadsheetApp.getUi()
  if (ui.alert('Ngắt quyền truy cập bằng khóa quản trị cũ?', ui.ButtonSet.YES_NO) !== ui.Button.YES)
    return
  PropertiesService.getScriptProperties().setProperty('HCT_ADMIN', 'hct_' + randomKey_())
  setupHCT()
}

function checkSheet_(sheet) {
  if (
    !sheet ||
    JSON.stringify(sheet.getRange(1, 1, 1, HEADERS.length).getValues()[0]) !== JSON.stringify(HEADERS)
  )
    throw Error('Kiểm tra tiêu đề HCT_Students.')
}

function response_(data) {
  return ContentService.createTextOutput(JSON.stringify(data)).setMimeType(ContentService.MimeType.JSON)
}

function studentKey_(invite, email) {
  const bytes = Utilities.computeDigest(
    Utilities.DigestAlgorithm.SHA_256,
    invite + '|' + email,
    Utilities.Charset.UTF_8,
  )
  return bytes.map((b) => ('0' + (b & 255).toString(16)).slice(-2)).join('')
}

function matches_(a, b) {
  if (!a || typeof a !== 'string' || typeof b !== 'string' || a.length !== b.length) return false
  let difference = 0
  for (let i = 0; i < a.length; i++) difference |= a.charCodeAt(i) ^ b.charCodeAt(i)
  return difference === 0
}

function record_(r) {
  return {
    id: r[0],
    email: r[1],
    name: r[2],
    invite: r[3],
    joined: r[5],
    updated: r[6],
    steps: String(r[7])
      .split(' ')
      .filter((s) => VALID.has(s)),
  }
}

function handle_(body, file) {
  const sheet = SpreadsheetApp.openById(file).getSheetByName(TAB)
  checkSheet_(sheet)
  const count = sheet.getLastRow() - 1
  const learner = body.action === 'sync'
  const rows = count ? sheet.getRange(2, 1, count, learner ? 1 : HEADERS.length).getValues() : []
  const now = new Date().toISOString()
  const denied = { error: 'denied' }
  const index = rows.findIndex((r) => r[0] === body.id)
  const row =
    learner && index >= 0 ? sheet.getRange(index + 2, 1, 1, HEADERS.length).getValues()[0] : rows[index]
  if (body.action === 'sync') {
    if (!row || !matches_(studentKey_(row[3], row[1]), body.proof)) return denied
    if (
      !Array.isArray(body.steps) ||
      body.steps.length > VALID.size ||
      body.steps.some((code) => !VALID.has(code))
    )
      return { error: 'steps' }
    const union = new Set(record_(row).steps)
    const old = union.size
    body.steps.forEach((code) => union.add(code))
    if (!row[5] || union.size > old) {
      row[5] = row[5] || now
      if (union.size > old) row[6] = now
      row[7] = Array.from(union).join(' ')
      sheet.getRange(index + 2, 6, 1, 3).setValues([row.slice(5, 8)])
    }
    return { steps: Array.from(union), updated: row[6] }
  }
  // doPost verifies the teacher credential before allowing any of the following actions.
  if (body.action === 'add' || body.action === 'edit') {
    const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : ''
    const name = typeof body.name === 'string' ? body.name.trim() : ''
    if (
      email.length > 254 ||
      !/^[a-z0-9_][a-z0-9_.+'%-]*@[a-z0-9.-]+\.[a-z]{2,}$/i.test(email) ||
      name.length > 80 ||
      /^[=+@-]|[\x00-\x1f]/.test(name)
    )
      return { error: 'invalid' }
    if (rows.some((r) => r[1] === email && (body.action === 'add' || r !== row)))
      return { error: 'duplicate' }
    if (body.action === 'add') {
      const entry = [Utilities.getUuid(), email, name, randomKey_(), now, '', '', '']
      sheet.appendRow(entry)
      rows.push(entry)
    } else {
      if (!row) return { error: 'missing' }
      if (row[1] !== email) row[3] = randomKey_()
      row[1] = email
      row[2] = name
      sheet.getRange(index + 2, 2, 1, 3).setValues([row.slice(1, 4)])
    }
  } else if (body.action === 'rotate' || body.action === 'remove') {
    if (!row) return { error: 'missing' }
    if (body.action === 'rotate') {
      row[3] = randomKey_()
      sheet.getRange(index + 2, 4).setValue(row[3])
    } else {
      sheet.deleteRow(index + 2)
      rows.splice(index, 1)
    }
  } else if (body.action !== 'list') return denied
  return { students: rows.map(record_) }
}

function doPost(e) {
  const lock = LockService.getScriptLock()
  try {
    if (!e || !e.postData || e.postData.contents.length > 16000) return response_({ error: 'invalid' })
    const body = JSON.parse(e.postData.contents)
    const props = PropertiesService.getScriptProperties()
    const file = props.getProperty('HCT_FILE')
    if (!file) return response_({ error: 'setup' })
    if (body.action === 'sync') {
      if (
        typeof body.proof !== 'string' ||
        !/^[0-9a-f]{64}$/.test(body.proof) ||
        typeof body.id !== 'string' ||
        !/^[0-9a-f-]{36}$/.test(body.id)
      )
        return response_({ error: 'denied' })
    } else if (!matches_(props.getProperty('HCT_ADMIN'), body.key)) return response_({ error: 'denied' })
    if (!lock.tryLock(12000)) return response_({ error: 'busy' })
    const result = handle_(body, file)
    SpreadsheetApp.flush()
    return response_(result)
  } catch (_) {
    return response_({ error: 'sheet' })
  } finally {
    if (lock.hasLock()) lock.releaseLock()
  }
}
