import{c as I,v as Z,r as q,j as e,p as le,s as Se,S as ee,t as Q,L as ce,R as se,C as ie,a as z,b as $,d as Ce,U as J,X as he,e as Ne,i as Te,P as de,T as qe,f as ue,g as me,m as He,h as _e,k as Le,l as Ee,n as R,o as Ae,q as Ie,u as De,w as Me,x as Ke,y as pe,A as Re,z as ne,E as Ue,B as Ge,D as Pe,F as W,G as Ve,H as Be,I as Oe,J as B,K as Fe,M as ze,N as $e}from"./index-CCR8y03M.js";const Je=[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]],Xe=I("copy",Je);const Qe=[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z",key:"1oefj6"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5",key:"wfsgrz"}],["path",{d:"M8 13h2",key:"yr2amv"}],["path",{d:"M14 13h2",key:"un5t4a"}],["path",{d:"M8 17h2",key:"2yhykz"}],["path",{d:"M14 17h2",key:"10kma7"}]],We=I("file-spreadsheet",Qe);const Ye=[["path",{d:"M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z",key:"1s6t7t"}],["circle",{cx:"16.5",cy:"7.5",r:".5",fill:"currentColor",key:"w0ekpg"}]],Ze=I("key-round",Ye);const en=[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2",key:"1w4ew1"}],["path",{d:"M7 11V7a5 5 0 0 1 9.9-1",key:"1mm8w8"}]],xe=I("lock-open",en);const nn=[["path",{d:"M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z",key:"1c8476"}],["path",{d:"M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7",key:"1ydtos"}],["path",{d:"M7 3v4a1 1 0 0 0 1 1h7",key:"t51u73"}]],tn=I("save",nn);const sn=[["path",{d:"M12 3v12",key:"1x0j5s"}],["path",{d:"m17 8-5-5-5 5",key:"7q97r8"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}]],rn=I("upload",sn);const an=[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}],["line",{x1:"19",x2:"19",y1:"8",y2:"14",key:"1bvyxn"}],["line",{x1:"22",x2:"16",y1:"11",y2:"11",key:"1shjgl"}]],on=I("user-plus",an),ge=1496072567,ln="https://api.github.com/repositories/"+ge,re="gh-pages";async function Y(t,l,c){const o=await fetch(t,{method:c?"PUT":"GET",body:c,credentials:"omit",cache:"no-store",redirect:"error",referrerPolicy:"no-referrer",headers:{Authorization:"Bearer "+l,Accept:"application/vnd.github+json","X-GitHub-Api-Version":"2022-11-28",...c?{"Content-Type":"application/json"}:{}}});if([409,422].includes(o.status))throw new Error("Cấu hình đã thay đổi. Hãy tải lại và kiểm tra trước khi lưu.");if(!o.ok)throw new Error(o.status===401?"Phiên đăng nhập không hợp lệ hoặc đã hết hạn.":o.status===403?"Hãy kiểm tra quyền ghi Contents của GitHub.":"Không truy cập được cấu hình trên GitHub.");return o.json()}function cn(t){const l=new TextEncoder().encode(JSON.stringify(t,null,2)+`
`);if(l.length>9e5)throw new Error("Cần giảm dung lượng danh sách bài tập.");let c="";for(const o of l)c+=String.fromCharCode(o);return btoa(c)}async function hn(t){const l=await Y(ln,t);if(!l.permissions?.push)throw new Error("Tài khoản cần có quyền ghi vào kho khóa học.");if(l.id!==ge||!/^thanh990522\/[a-zA-Z0-9_.-]+$/.test(l.full_name))throw new Error("Không xác minh được kho GitHub của khóa học.");const c="https://api.github.com/repos/"+l.full_name+"/contents/classroom.json",o=await Y(c+"?ref="+re,t),i=new TextDecoder().decode(Uint8Array.from(atob(o.content),d=>d.charCodeAt(0))),s=Z(JSON.parse(i)),a=o.sha;if(!a)throw new Error("Thiếu phiên bản cấu hình.");async function u(d,p){const r=cn(Z(d)),h=await Y(c,t,JSON.stringify({message:"Update lesson availability and homework",content:r,branch:re,sha:p}));if(!h.content?.sha)throw new Error("Không xác minh được lần lưu này.");return h.content.sha}return{data:s,sha:a,publish:u}}const ae=`// IELTS with HCT · Google Apps Script V8, attached to a private spreadsheet.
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
  'r1-1-0 r1-1-1 q1-1-0 q1-1-1 q1-1-2 q1-1-3 q1-1-4 q1-1-5 r1-1-3 q1-1-6 q1-1-7 q1-1-8 q1-1-9 r1-2-0 r1-2-1 q1-2-0 q1-2-1 q1-2-2 q1-2-3 q1-2-4 q1-2-5 q1-2-6 q1-2-7 r1-3-0 r1-3-1 q1-3-0 q1-3-1 q1-3-2 q1-3-3 q1-3-4 q1-3-5 q1-3-6 q1-3-7 q1-3-8 r1-4-0 r1-4-1 q1-4-0 q1-4-1 q1-4-2 q1-4-3 q1-4-4 q1-4-5 q1-4-6 q1-4-7 q1-4-8 q1-4-9 q1-4-10 q1-4-11 q1-4-12 q1-4-13 q1-4-14 q1-4-15 q1-4-16 q1-4-17 r2-1-0 q2-1-0 q2-1-1 r2-1-2 q2-1-2 q2-1-3 q2-1-4 q2-1-5 q2-1-6 q2-1-7 r2-2-0 q2-2-0 q2-2-1 q2-2-2 q2-2-3 r2-2-2 r16-2-0 q16-2-0 q16-2-1 q2-2-6 q2-2-7 q2-2-8 q2-2-9 r2-3-0 r2-3-1 q2-3-0 q2-3-1 q2-3-2 q2-3-3 q2-3-4 r10-1-0 q10-1-0 q10-1-1 q2-3-7 q2-3-8 q2-3-9 q2-3-10 r2-4-0 q2-4-0 q2-4-1 q2-4-2 q2-4-3 q2-4-4 r2-5-0 q2-5-0 q2-5-1 q2-5-2 q2-5-3 q2-5-4 q2-5-5 r15-1-0 q15-1-0 q15-1-1 q2-5-8 q2-5-9 q2-5-10 q2-5-11 r3-1-0 r3-1-1 r3-1-2 r3-1-3 q3-1-0 q3-1-1 q3-1-2 q3-1-3 q3-1-4 q3-1-5 q3-1-6 r10-2-0 q10-2-0 q10-2-1 q3-1-9 q3-1-10 q3-1-11 q3-1-12 r3-2-0 q3-2-0 r3-2-2 q3-2-1 q3-2-2 q3-2-3 q3-2-4 r3-2-5 r3-2-6 q3-2-5 q3-2-6 q3-2-7 q3-2-8 r3-3-0 q3-3-0 r3-3-2 r3-3-3 q3-3-1 q3-3-2 r12-1-0 q12-1-0 q12-1-1 q3-3-5 q3-3-6 q3-3-7 q3-3-8 r3-4-0 q3-4-0 q3-4-1 r3-4-2 q3-4-2 q3-4-3 q3-4-4 q3-4-5 q3-4-6 q3-4-7 q3-4-8 r13-1-0 q13-1-0 q13-1-1 q3-4-11 q3-4-12 q3-4-13 q3-4-14 r3-5-0 r3-5-1 q3-5-0 r14-1-0 q14-1-0 q14-1-1 r14-2-0 q14-2-0 q14-2-1 q3-5-5 q3-5-6 q3-5-7 q3-5-8 r3-6-0 q3-6-0 r3-6-2 q3-6-1 r3-6-4 q3-6-2 r3-6-6 q3-6-3 r16-1-0 q16-1-0 q16-1-1 r17-1-0 q17-1-0 q17-1-1 q3-6-8 q3-6-9 q3-6-10 q3-6-11 r3-7-0 q3-7-0 q3-7-1 q3-7-2 q3-7-3 q3-7-4 q3-7-5 q3-7-6 r15-2-0 q15-2-0 q15-2-1 q3-7-9 q3-7-10 q3-7-11 q3-7-12 r4-1-0 r4-1-1 r4-1-2 r4-1-3 r4-1-4 r4-1-5 q4-1-0 q4-1-1 q4-1-2 q4-1-3 q4-1-4 q4-1-5 q4-1-6 q4-1-7 q4-1-8 q4-1-9 q4-1-10 q4-1-11 q4-1-12 q4-1-13 q4-1-14 q4-1-15 q4-1-16 q4-1-17 q4-1-18 r4-1-7 r11-1-0 q11-1-0 q11-1-1 q4-1-21 q4-1-22 q4-1-23 q4-1-24 r4-2-0 q4-2-0 q4-2-1 q4-2-2 q4-2-3 q4-2-4 q4-2-5 q4-2-6 r4-2-2 r11-2-0 q11-2-0 q11-2-1 q4-2-9 q4-2-10 q4-2-11 q4-2-12 r4-3-0 q4-3-0 q4-3-1 q4-3-2 q4-3-3 q4-3-4 r4-3-2 q4-3-5 q4-3-6 q4-3-7 q4-3-8 r4-4-0 q4-4-0 q4-4-1 q4-4-2 q4-4-3 q4-4-4 q4-4-5 q4-4-6 q4-4-7 q4-4-8 q4-4-9 q4-4-10 q4-4-11 q4-4-12 q4-4-13 q4-4-14 q4-4-15 q4-4-16 q4-4-17 q4-4-18 q4-4-19 r4-5-0 q4-5-0 q4-5-1 q4-5-2 q4-5-3 q4-5-4 q4-5-5 q4-5-6 q4-5-7 r4-5-2 q4-5-8 q4-5-9 q4-5-10 q4-5-11 r4-6-0 q4-6-0 q4-6-1 q4-6-2 q4-6-3 q4-6-4 q4-6-5 q4-6-6 q4-6-7 q4-6-8 r4-7-0 q4-7-0 q4-7-1 q4-7-2 q4-7-3 q4-7-4 q4-7-5 q4-7-6 q4-7-7 q4-7-8 r4-8-0 q4-8-0 q4-8-1 q4-8-2 q4-8-3 q4-8-4 q4-8-5 q4-8-6 q4-8-7 q4-8-8 r5-1-0 r5-1-1 r5-1-2 r5-1-3 q5-1-0 q5-1-1 q5-1-2 q5-1-3 q5-1-4 q5-1-5 q5-1-6 q5-1-7 q5-1-8 q5-1-9 r5-2-0 q5-2-0 q5-2-1 q5-2-2 q5-2-3 q5-2-4 q5-2-5 q5-2-6 q5-2-7 q5-2-8 q5-2-9 q5-2-10 q5-2-11 q5-2-12 q5-2-13 q5-2-14 q5-2-15 q5-2-16 q5-2-17 q5-2-18 q5-2-19 q5-2-20 q5-2-21 q5-2-22 q5-2-23 r5-3-0 r5-3-1 r5-3-2 q5-3-0 q5-3-1 q5-3-2 q5-3-3 q5-3-4 q5-3-5 r17-2-0 q17-2-0 q17-2-1 q5-3-8 q5-3-9 q5-3-10 q5-3-11 r5-4-0 q5-4-0 q5-4-1 q5-4-2 q5-4-3 q5-4-4 q5-4-5 q5-4-6 q5-4-7 q5-4-8 q5-4-9 q5-4-10 r6-1-0 q6-1-0 r10-3-0 q10-3-0 q10-3-1 q6-1-3 q6-1-4 q6-1-5 q6-1-6 r6-2-0 q6-2-0 q6-2-1 r11-3-0 q11-3-0 q11-3-1 q6-2-4 q6-2-5 q6-2-6 q6-2-7 r6-3-0 q6-3-0 q6-3-1 q6-3-2 r18-1-0 q18-1-0 q6-3-4 q6-3-5 q6-3-6 q6-3-7 r7-1-0 r7-1-1 r7-1-2 q7-1-0 q7-1-1 q7-1-2 q7-1-3 q7-1-4 q7-1-5 q7-1-6 q7-1-7 q7-1-8 q7-1-9 q7-1-10 q7-1-11 q7-1-12 q7-1-13 q7-1-14 q7-1-15 q7-1-16 q7-1-17 q7-1-18 q7-1-19 q7-1-20 q7-1-21 q7-1-22 q7-1-23 q7-1-24 q7-1-25 q7-1-26 q7-1-27 r7-3-0 q7-3-0 q7-3-1 q7-3-2 q7-3-3 q7-3-4 q7-3-5 q7-3-6 q7-3-7 q7-3-8 q7-3-9 q7-3-10 q7-3-11 q7-3-12 q7-3-13 q7-3-14 q7-3-15 q7-3-16 q7-3-17 q7-3-18 q7-3-19 q7-3-20 q7-3-21 q7-3-22 q7-3-23 q7-3-24 q7-3-25 q7-3-26 q7-3-27 r7-2-0 q7-2-0 q7-2-1 q7-2-2 q7-2-3 q7-2-4 q7-2-5 q7-2-6 r12-2-0 q12-2-0 q12-2-1 q7-2-9 q7-2-10 q7-2-11 q7-2-12 r7-4-0 q7-4-0 q7-4-1 q7-4-2 q7-4-3 q7-4-4 q7-4-5 q7-4-6 q7-4-7 q7-4-8 q7-4-9 r12-3-0 q12-3-0 q12-3-1 q7-4-12 q7-4-13 q7-4-14 q7-4-15 r8-1-0 r8-1-1 q8-1-0 q8-1-1 q8-1-2 q8-1-3 q8-1-4 q8-1-5 q8-1-6 q8-1-7 r8-2-0 q8-2-0 q8-2-1 q8-2-2 q8-2-3 q8-2-4 q8-2-5 q8-2-6 q8-2-7 q8-2-8 q8-2-9 q8-2-10 r8-3-0 q8-3-0 q8-3-1 q8-3-2 q8-3-3 q8-3-4 r8-3-3 q8-3-5 q8-3-6 r16-3-0 q16-3-0 q16-3-1 q8-3-9 q8-3-10 q8-3-11 q8-3-12 r8-4-0 q8-4-0 q8-4-1 q8-4-2 q8-4-3 r8-4-2 q8-4-4 q8-4-5 q8-4-6 q8-4-7 q8-4-8 q8-4-9 q8-4-10 q8-4-11 q8-4-12 q8-4-13 r14-3-0 q14-3-0 q14-3-1 r15-3-0 q15-3-0 q15-3-1 q8-4-18 q8-4-19 q8-4-20 q8-4-21 r9-1-0 r9-1-1 r9-1-2 r9-1-3 q9-1-0 q9-1-1 q9-1-2 q9-1-3 q9-1-4 q9-1-5 q9-1-6 q9-1-7 q9-1-8 q9-1-9 r13-2-0 q13-2-0 q13-2-1 q9-1-12 q9-1-13 q9-1-14 q9-1-15 r9-2-0 q9-2-0 q9-2-1 q9-2-2 q9-2-3 q9-2-4 q9-2-5 q9-2-6 q9-2-7 r9-3-0 q9-3-0 q9-3-1 r13-3-0 q13-3-0 q13-3-1 r18-2-0 q18-2-0 q9-3-5 q9-3-6 q9-3-7 q9-3-8 r9-4-0 q9-4-0 q9-4-1 q9-4-2 r17-3-0 q17-3-0 q17-3-1 r18-3-0 q18-3-0 q9-4-6 q9-4-7 q9-4-8 q9-4-9'.split(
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
      !/^[a-z0-9_][a-z0-9_.+'%-]*@[a-z0-9.-]+\\.[a-z]{2,}$/i.test(email) ||
      name.length > 80 ||
      /^[=+@-]|[\\x00-\\x1f]/.test(name)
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
`,je="hct-sheet-url",O=t=>t instanceof Error?t.message:"Vui lòng thử lại.",dn=t=>t&&Number.isFinite(Date.parse(t))?new Date(t).toLocaleString("vi-VN",{day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit",timeZone:"Asia/Ho_Chi_Minh"}):"";function qn(){try{return localStorage.getItem(je)||""}catch{return""}}async function fe(t){try{return await navigator.clipboard.writeText(t),!0}catch{return!1}}function un({connect:t}){const[l,c]=q.useState(""),[o,i]=q.useState(!1),[s,a]=q.useState(""),u=location.origin==="https://thanh990522.github.io"||["localhost","127.0.0.1"].includes(location.hostname);async function d(p){if(p.preventDefault(),o||!u)return;const r=p.currentTarget,h=new FormData(r),b=String(h.get("url")).trim(),k=String(h.get("adminSecret")).trim();r.elements.namedItem("adminSecret").value="",i(!0),c("");try{const _=De(b),L=Me(_,k),E=await L({action:"list"});try{localStorage.setItem(je,b)}catch{}t({deployment:_,call:L,students:E})}catch(_){c(O(_))}finally{i(!1)}}return e.jsxs("div",{className:"sheet-setup",children:[e.jsxs("form",{className:"assignment-editor",onSubmit:d,autoComplete:"off",children:[e.jsxs("h2",{children:[e.jsx(We,{}),"Theo dõi học viên"]}),e.jsx("small",{children:"Thêm email, gửi liên kết riêng và xem tiến độ từng buổi trong lớp của bạn."}),u?e.jsxs(e.Fragment,{children:[e.jsxs("label",{children:["URL ứng dụng web Apps Script",e.jsx("input",{type:"url",required:!0,name:"url",defaultValue:qn(),placeholder:"https://script.google.com/macros/s/…/exec"})]}),e.jsxs("label",{children:["Khóa quản trị Google Sheets",e.jsx("input",{type:"password",name:"adminSecret",required:!0,placeholder:"hct_…",autoComplete:"off"})]}),e.jsx("small",{children:"Chỉ dùng URL do chính bạn triển khai. Khóa chỉ được giữ trong phiên quản trị này."}),l&&e.jsx("p",{role:"alert",children:l}),e.jsxs("button",{className:"primary",disabled:o,children:[e.jsx(ee,{}),o?"Đang xác minh…":"Kết nối Google Sheets"]})]}):e.jsx("p",{role:"alert",children:"Hãy mở website chính thức để kết nối lớp."})]}),e.jsxs("div",{className:"sheet-guide",children:[e.jsx("h3",{children:"Kết nối và cập nhật"}),e.jsxs("p",{children:["Đã có lớp? Thay mã Code.gs, lưu rồi vào"," ",e.jsx("b",{children:"Triển khai → Quản lý bản triển khai → Chỉnh sửa → Phiên bản mới"})," để đồng bộ câu mới và giữ liên kết hiện tại."]}),e.jsxs("ol",{children:[e.jsxs("li",{children:["Mở"," ",e.jsx("a",{href:"https://sheets.new/",target:"_blank",rel:"noreferrer",children:"Google Sheets mới ↗"}),", giữ quyền chia sẻ ",e.jsx("b",{children:"Bị hạn chế"}),". Chọn ",e.jsx("b",{children:"Tiện ích mở rộng → Apps Script"}),"."]}),e.jsxs("li",{children:["Thay mã trong Code.gs bằng mã dưới đây, lưu và tải lại bảng tính.",e.jsxs("button",{className:"secondary",type:"button",onClick:async()=>a(await fe(ae)?"copied":"manual"),children:[e.jsx(Xe,{}),s==="copied"?"Đã sao chép":"Sao chép mã Apps Script"]}),s==="manual"&&e.jsx("textarea",{readOnly:!0,"aria-label":"Mã Apps Script",onFocus:p=>p.target.select(),value:ae})]}),e.jsxs("li",{children:["Trong bảng tính, chọn ",e.jsx("b",{children:"IELTS with HCT → Khởi tạo và xem khóa"}),". Cấp quyền cho mã của bạn và sao chép khóa quản trị."]}),e.jsxs("li",{children:["Trong Apps Script, chọn ",e.jsx("b",{children:"Triển khai → Tùy chọn triển khai mới → Ứng dụng web"}),". Thực thi dưới tên ",e.jsx("b",{children:"Tôi"}),", quyền truy cập ",e.jsx("b",{children:"Bất kỳ ai"}),". Dán URL /exec và khóa vào biểu mẫu."]})]}),e.jsx("small",{children:"Ứng dụng web kiểm tra quyền ở mỗi yêu cầu. Bảng tính vẫn riêng tư. Không gửi khóa quản trị cho học viên."})]})]})}function mn(t){const l=le(t).flatMap(i=>i.lessons.flatMap(s=>Se[s])),c=(i,s,a)=>({id:"demo-"+s,name:i,email:["an","minh","chi","linh"][s]+"@example.com",invite:"",steps:l.slice(0,a),joined:a?new Date().toISOString():"",updated:a?new Date().toISOString():""});let o=[c("Nguyễn An",0,Math.round(l.length*.64)),c("Lê Minh",1,13),c("Phạm Chi",2,0),c("Trần Linh",3,l.length)];return{deployment:"",students:o,call:async i=>{if(i.action==="remove"&&(o=o.filter(s=>s.id!==i.id)),i.action==="add"||i.action==="edit"){if(o.some(a=>a.email===i.email&&a.id!==i.id))throw new Error("Email này đã có trong lớp.");const s={name:i.name,email:i.email};i.action==="edit"?o=o.map(a=>a.id===i.id?{...a,...s}:a):o=[...o,{...c("",0,0),...s,id:crypto.randomUUID()}]}return o}}}function ye({data:t,preview:l=!1}){const[c,o]=q.useState(()=>l?mn(t):void 0);return c?e.jsx(pn,{data:t,connection:c,disconnect:()=>o(void 0)}):e.jsx(un,{connect:o})}function oe({n:t}){return e.jsxs("span",{className:"track-meter",children:[e.jsx("progress",{"aria-label":"Tỷ lệ hoàn thành",max:"100",value:t}),e.jsxs("b",{children:[t,"%"]})]})}function pn({data:t,connection:l,disconnect:c}){const{deployment:o,call:i}=l,s=!o,[a,u]=q.useState(l.students),[d,p]=q.useState(!1),[r,h]=q.useState(""),[b,k]=q.useState(""),[_,L]=q.useState(""),[E,w]=q.useState(""),[U,G]=q.useState(""),[D,C]=q.useState(""),[x,A]=q.useState(),[N,v]=q.useState(""),f=le(t),T=f.find(n=>n.id===_),be=T?.lessons??f.flatMap(n=>n.lessons),M=a.map(n=>{const m=new Set(n.steps);return{s:n,steps:m,...Q(be,m)}}),X=M.filter(({s:n,percent:m})=>(!E||(E==="done"?m===100:E==="new"?m===0:m>0&&m<100))&&(n.name+" "+n.email).toLowerCase().includes(U.trim().toLowerCase())),y=a.find(n=>n.id===D),P=new Set(y?.steps),ve=M.filter(n=>n.percent===100).length,ke=M[0]?.total?Math.floor(100*M.reduce((n,m)=>n+m.count,0)/(M[0].total*M.length)):0;function S(){h(""),k(""),v("")}async function V(n,m){if(!d){p(!0),S();try{const g=await i(n);u(g),h(m),(n.action==="add"||n.action==="edit")&&(C(g.find(j=>j.email===n.email)?.id??""),L(""),w(""),G(""),A(void 0)),n.action==="remove"&&C("")}catch(g){k(O(g))}finally{p(!1)}}}q.useEffect(()=>{if(s||d||x)return;let n=!0;const m=setInterval(async()=>{if(!document.hidden)try{const g=await i({action:"list"});n&&u(g)}catch(g){n&&k(O(g))}},6e4);return()=>{n=!1,clearInterval(m)}},[s,i,d,x]);async function we(n){if(!(!n||d||s)){p(!0),S();try{if(n.size>16e3)throw new Error("Tệp báo cáo quá lớn.");const m=await Ke(o,a,await n.text());u(await i({action:"list"})),h("Đã nhập tiến độ của "+m+".")}catch(m){k(O(m))}finally{p(!1)}}}return e.jsxs("div",{className:"roster",children:[e.jsxs("div",{className:"manager-label",children:[e.jsxs("div",{children:[e.jsx("h2",{children:"Học viên"}),e.jsx("small",{children:s?"Dữ liệu minh họa · Không nhập email thật":"Google Sheets riêng · Tự làm mới mỗi phút"})]}),e.jsxs("div",{children:[!s&&e.jsx("button",{className:"icon",disabled:d,title:"Ngắt Google Sheets","aria-label":"Ngắt Google Sheets",onClick:c,children:e.jsx(ce,{})}),e.jsx("button",{className:"icon",disabled:d,title:"Làm mới","aria-label":"Làm mới",onClick:()=>V({action:"list"},"Đã cập nhật tiến độ."),children:e.jsx(se,{})}),e.jsxs("button",{className:"primary",disabled:d||!!x,onClick:()=>{S(),A({name:"",email:""})},children:[e.jsx(on,{}),"Thêm học viên"]})]})]}),b&&e.jsx("p",{role:"alert",children:b}),r&&e.jsx("p",{className:"saved-message",role:"status",children:r}),x?e.jsxs("form",{className:"assignment-editor roster-form",onSubmit:n=>{n.preventDefault();const m=x.email.trim().toLowerCase();x.id&&y?.email!==m&&!confirm("Đổi email sẽ vô hiệu hóa liên kết cũ. Giữ tiến độ và cấp liên kết mới?")||V({...x,action:x.id?"edit":"add",name:x.name.trim(),email:m},x.id?"Đã cập nhật thông tin.":"Đã thêm học viên. Hãy sao chép và gửi riêng liên kết mời.")},children:[e.jsx("h3",{children:x.id?"Chỉnh sửa học viên":"Học viên mới"}),e.jsxs("label",{children:["Email học viên",e.jsx("input",{type:"email",required:!0,autoFocus:!0,maxLength:254,placeholder:"hocvien@example.com",value:x.email,onChange:n=>A({...x,email:n.target.value})})]}),e.jsxs("label",{children:["Họ và tên (tùy chọn)",e.jsx("input",{maxLength:80,value:x.name,onChange:n=>A({...x,name:n.target.value})})]}),e.jsx("small",{children:"Thông tin lưu trực tiếp vào bảng tính riêng. Website không tự gửi thư mời."}),e.jsxs("div",{className:"between-row",children:[e.jsx("button",{className:"text",type:"button",disabled:d,onClick:()=>{A(void 0),S()},children:"Hủy"}),e.jsxs("button",{className:"primary",disabled:d,children:[e.jsx(ie,{}),d?"Đang lưu…":"Lưu học viên"]})]})]}):e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"track-filters",children:[e.jsxs("label",{children:[e.jsx(z,{}),e.jsxs("select",{"aria-label":"Lọc theo buổi",value:T?.id??"",onChange:n=>{L(n.target.value),S()},children:[e.jsx("option",{value:"",children:"Tất cả buổi học"}),f.map((n,m)=>e.jsxs("option",{value:n.id,children:["Buổi ",$(m+1)," · ",n.title]},n.id))]})]}),e.jsxs("label",{children:[e.jsx(Ce,{}),e.jsx("input",{type:"search","aria-label":"Tìm học viên",placeholder:"Tên hoặc email",value:U,onChange:n=>{G(n.target.value),C(""),S()}})]}),e.jsxs("select",{"aria-label":"Trạng thái học",value:E,onChange:n=>{w(n.target.value),C(""),S()},children:[e.jsx("option",{value:"",children:"Mọi trạng thái"}),e.jsx("option",{value:"new",children:"Chưa học"}),e.jsx("option",{value:"partial",children:"Đang học"}),e.jsx("option",{value:"done",children:"Đã xong"})]})]}),e.jsxs("div",{className:"track-summary",children:[e.jsxs("div",{children:[e.jsx(J,{}),e.jsxs("span",{children:[e.jsx("small",{children:"Sĩ số"}),e.jsx("b",{children:a.length})]})]}),e.jsxs("div",{children:[e.jsx(ie,{}),e.jsxs("span",{children:[e.jsx("small",{children:"Hoàn thành"}),e.jsxs("b",{children:[ve,"/",a.length]})]})]}),e.jsxs("div",{children:[e.jsx(z,{}),e.jsxs("span",{children:[e.jsx("small",{children:"Trung bình lớp"}),e.jsxs("b",{children:[ke,"%"]})]})]})]}),y&&e.jsxs("section",{className:"track-detail",children:[e.jsxs("div",{className:"between-row",children:[e.jsxs("div",{children:[e.jsx("h3",{children:y.name||y.email}),y.name&&e.jsx("small",{children:y.email})]}),e.jsx("button",{className:"icon","aria-label":"Đóng chi tiết",onClick:()=>{C(""),S()},children:e.jsx(he,{})})]}),e.jsxs("div",{className:"person-actions",children:[!s&&e.jsxs("button",{className:"secondary",disabled:d,onClick:async()=>{S();const n=Te(o,y);await fe(n)?h("Đã sao chép. Gửi riêng cho học viên, kèm lời nhắc nhập đúng email đã đăng ký."):v(n)},children:[e.jsx(Ne,{}),"Sao chép liên kết mời"]}),e.jsxs("button",{className:"text",disabled:d,onClick:()=>{S(),A({id:y.id,name:y.name,email:y.email})},children:[e.jsx(de,{}),"Sửa"]}),!s&&e.jsxs("button",{className:"text",disabled:d,onClick:()=>{confirm("Vô hiệu hóa liên kết và các kết nối hiện tại của học viên này?")&&V({action:"rotate",id:y.id},"Đã đổi liên kết. Hãy gửi liên kết mới cho học viên.")},children:[e.jsx(se,{}),"Đổi liên kết"]}),e.jsxs("button",{className:"text danger",disabled:d,onClick:()=>{confirm("Xóa "+y.email+" và tiến độ khỏi Google Sheets? Không thể hoàn tác trong trang quản trị.")&&V({action:"remove",id:y.id},"Đã xóa học viên.")},children:[e.jsx(qe,{}),"Xóa"]})]}),N&&e.jsx("input",{readOnly:!0,value:N,"aria-label":"Liên kết mời riêng",onFocus:n=>n.target.select()}),e.jsx("div",{className:"session-insights",children:f.map((n,m)=>{if(T&&n!==T)return null;const g=Q(n.lessons,P);return e.jsxs("details",{open:!!T,children:[e.jsxs("summary",{children:[e.jsx(ue,{}),e.jsxs("span",{children:[e.jsxs("b",{children:["Buổi ",$(m+1)," · ",n.title]}),e.jsxs("small",{children:[n.date&&me(n.date)+" · ",g.read,"/",g.theory," lý thuyết · ",g.submitted,"/",g.questions," câu"]})]}),e.jsx(oe,{n:g.percent})]}),He(n).map(j=>{const H=Q([j.id],P),K=_e(j,P);return e.jsxs("div",{children:[e.jsxs("span",{children:[j.numberedTitle," ",t.closed.includes(j.id)&&"· Đã đóng"]}),e.jsxs("small",{children:[H.read,"/",H.theory," mục · ",H.submitted,"/",H.questions," câu · Homework ",K.submitted,"/",K.total]})]},j.id)}),Le(t).filter(j=>n.lessons.includes(j.lesson)).map(j=>{const H=Ee(R[j.lesson][j.tab].range);return e.jsxs("div",{children:[e.jsxs("b",{children:["Homework · ",j.title]}),e.jsxs("small",{children:[H.filter(K=>P.has("q"+Ae(j.lesson,K))).length,"/",H.length," câu"]})]},j.id)})]},n.id+(T?"active":"all"))})})]}),e.jsxs("div",{className:"roster-list",children:[e.jsxs("div",{className:"track-columns",children:[e.jsxs("span",{children:["Học viên (",X.length,")"]}),e.jsx("span",{children:"Lý thuyết"}),e.jsx("span",{children:"Câu đã nộp"}),e.jsx("span",{children:"Tiến độ"}),e.jsx("span",{children:"Cập nhật"})]}),X.map(({s:n,read:m,theory:g,submitted:j,questions:H,percent:K})=>e.jsxs("button",{className:"track-columns","aria-pressed":n.id===D,onClick:()=>{S(),C(n.id===D?"":n.id),requestAnimationFrame(()=>document.querySelector(".track-detail")?.scrollIntoView({block:"nearest"}))},children:[e.jsxs("span",{children:[e.jsx("b",{children:n.name||n.email}),n.name&&e.jsx("small",{children:n.email})]}),e.jsxs("span",{children:[m,"/",g,e.jsx("small",{children:" lý thuyết"})]}),e.jsxs("span",{children:[j,"/",H,e.jsx("small",{children:" câu"})]}),e.jsx(oe,{n:K}),e.jsx("small",{children:dn(n.updated)||(n.joined?"Đã kết nối":"Chưa vào lớp")}),e.jsx(Ie,{})]},n.id)),!X.length&&e.jsx("div",{className:"hw-empty",children:a.length?"Không có học viên phù hợp.":"Chọn Thêm học viên để bắt đầu theo dõi lớp."})]}),e.jsxs("div",{className:"track-foot",children:[e.jsx("small",{children:"Chọn một học viên để xem từng bài. Mỗi mục đã học và mỗi câu từng nộp được tính một lần trong lịch. Giờ Việt Nam."}),!s&&e.jsxs("label",{className:"secondary",children:[e.jsx(rn,{}),"Nhập báo cáo",e.jsx("input",{hidden:!0,type:"file",accept:".json",disabled:d,onChange:n=>{we(n.target.files?.[0]),n.target.value=""}})]})]})]})]})}const F=Fe.map((t,l)=>({title:"Chuyên đề "+$(l+1)+" · "+t.name,members:B.filter(c=>ze(c.chapterIndex)===l)})),te=t=>t instanceof Error&&!(t instanceof TypeError)?t.message:"Không thể kết nối GitHub. Kiểm tra kết nối mạng và thử lại.";function xn({data:t,change:l}){const[c,o]=q.useState(0),{members:i}=F[c],s=i.map(u=>u.id),a=s.filter(u=>!t.closed.includes(u)).length;return e.jsxs(e.Fragment,{children:[e.jsx("div",{className:"group-picker",children:F.map((u,d)=>e.jsxs("button",{"aria-pressed":d===c,onClick:()=>o(d),children:["Chuyên đề ",$(d+1)]},u.title))}),e.jsxs("div",{className:"manager-label",children:[e.jsxs("div",{children:[e.jsx("h3",{children:F[c].title}),e.jsxs("small",{children:["Đang mở ",a,"/",s.length," bài"]})]}),e.jsxs("div",{children:[e.jsx("button",{className:"text",disabled:!a,onClick:()=>l(W(t,s,!1)),children:"Đóng nhóm"}),e.jsx("button",{className:"text",disabled:a===s.length,onClick:()=>l(W(t,s,!0)),children:"Mở nhóm"})]})]}),Ve.map((u,d)=>{const p=i.filter(r=>r.chapterIndex===d);return p.length?e.jsxs("section",{className:"manage-list",children:[e.jsx("h4",{children:u.title}),p.map(r=>{const h=!t.closed.includes(r.id);return e.jsxs("div",{children:[e.jsx("span",{children:r.lessonLabel}),e.jsxs("div",{children:[e.jsx("b",{children:r.title}),e.jsxs("small",{children:[R[r.id].length," mục · ",r.tasks.length," câu"]})]}),e.jsxs("button",{className:"availability",role:"switch","aria-label":r.numberedTitle,"aria-checked":h,onClick:()=>l(W(t,[r.id],!h)),children:[h?e.jsx(xe,{}):e.jsx(Be,{}),h?"Mở":"Đóng",e.jsx("i",{})]})]},r.id)})]},d):null})]})}function gn({assignment:t,data:l,close:c,change:o}){const[i,s]=q.useState(t),[a,u]=q.useState(""),d=R[i.lesson];function p(r){r.preventDefault();try{const h=l.homework.filter(b=>b.id!==i.id);o(Z({...l,homework:[i,...h]})),c()}catch(h){u(te(h))}}return e.jsxs("form",{className:"assignment-editor",onSubmit:p,children:[e.jsxs("div",{className:"between-row",children:[e.jsx("h3",{children:l.homework.some(r=>r.id===i.id)?"Chỉnh sửa":"Giao bài tập"}),e.jsx("button",{type:"button",onClick:c,className:"icon","aria-label":"Đóng biểu mẫu",children:e.jsx(he,{})})]}),e.jsxs("label",{children:["Tên bài giao",e.jsx("input",{required:!0,maxLength:120,value:i.title,onChange:r=>s({...i,title:r.target.value}),placeholder:"Ví dụ · Luyện viết đoạn khái quát"})]}),e.jsxs("label",{children:["Bài học",e.jsx("select",{value:i.lesson,onChange:r=>{const h=r.target.value;s({...i,lesson:h,tab:R[h].findIndex(b=>b.range)})},children:F.map(r=>e.jsx("optgroup",{label:r.title,children:r.members.map(h=>e.jsx("option",{value:h.id,children:h.numberedTitle},h.id))},r.title))})]}),e.jsxs("label",{children:["Nhóm câu hỏi",e.jsx("select",{value:i.tab,onChange:r=>s({...i,tab:Number(r.target.value)}),children:d.map((r,h)=>r.range&&e.jsxs("option",{value:h,children:[r.title," · ",r.range[1]-r.range[0]+1," câu"]},h))})]}),e.jsxs("label",{children:["Yêu cầu",e.jsx("textarea",{rows:3,maxLength:1200,value:i.instructions,onChange:r=>s({...i,instructions:r.target.value}),placeholder:"Hướng dẫn dành cho lớp…"})]}),e.jsxs("label",{children:["Hạn nộp · 23:59 giờ Việt Nam",e.jsx("input",{type:"date",value:i.due,onChange:r=>s({...i,due:r.target.value})})]}),e.jsxs("label",{className:"publish-check",children:[e.jsx("input",{type:"checkbox",checked:i.active,onChange:r=>s({...i,active:r.target.checked})})," ","Hiển thị trong Homework"]}),l.closed.includes(i.lesson)&&e.jsx("small",{children:"Bài học đang đóng. Bài giao sẽ ẩn đến khi mở bài học."}),a&&e.jsx("p",{role:"alert",children:a}),e.jsxs("div",{className:"between-row",children:[e.jsx("button",{type:"button",className:"text",onClick:c,children:"Hủy"}),e.jsxs("button",{className:"primary",children:[e.jsx($e,{}),"Áp dụng"]})]})]})}function jn({data:t,change:l,editing:c,edit:o}){if(c)return e.jsx(gn,{assignment:c,data:t,close:()=>o(),change:l});function i(){const s=B.find(a=>!t.closed.includes(a.id))??B[0];o({id:crypto.randomUUID(),title:"",lesson:s.id,tab:R[s.id].findIndex(a=>a.range),due:"",active:!0,instructions:""})}return e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"manager-label",children:[e.jsxs("div",{children:[e.jsx("h3",{children:"Homework"}),e.jsxs("small",{children:[t.homework.length," bài đã tạo"]})]}),e.jsxs("button",{className:"primary",onClick:i,children:[e.jsx(Oe,{}),"Giao bài"]})]}),t.homework.map(s=>e.jsxs("div",{className:"assigned-row",children:[e.jsxs("div",{children:[e.jsx("b",{children:s.title}),e.jsxs("small",{children:[B.find(a=>a.id===s.lesson)?.numberedTitle," · ",R[s.lesson][s.tab].title]}),e.jsxs("small",{children:[me(s.due)," ",t.closed.includes(s.lesson)&&"· Bài học đang đóng"]})]}),e.jsxs("div",{children:[e.jsx("button",{className:"text",onClick:()=>l({...t,homework:t.homework.map(a=>a.id===s.id?{...a,active:!a.active}:a)}),children:s.active?"Tạm ẩn":"Hiển thị"}),e.jsx("button",{className:"icon","aria-label":"Sửa "+s.title,onClick:()=>o(s),children:e.jsx(de,{})}),e.jsx("button",{className:"icon","aria-label":"Xóa "+s.title,onClick:()=>{confirm("Xóa bài giao “"+s.title+"” khỏi danh sách?")&&l({...t,homework:t.homework.filter(a=>s.id!==a.id)})},children:e.jsx(qe,{})})]})]},s.id)),!t.homework.length&&e.jsxs("div",{className:"empty",children:[e.jsx(ne,{}),e.jsx("h3",{children:"Chưa có bài giao"}),e.jsx("p",{children:"Chọn một nhóm câu hỏi và đặt hạn nộp cho lớp."})]}),e.jsx("small",{children:"Học viên làm trong khóa học và có thể tải bài để gửi riêng. Không ghi thông tin cá nhân vào bài giao công khai."})]})}function fn({session:t,exit:l}){const c=pe(),[o,i]=q.useState(t?.sha||""),[s,a]=q.useState(t?.data??c),[u,d]=q.useState(s),[p,r]=q.useState(!1),[h,b]=q.useState(0),[k,_]=q.useState(),[L,E]=q.useState(),w=L??k,[U,G]=q.useState(""),[D,C]=q.useState(""),x=JSON.stringify(u)!==JSON.stringify(s);q.useEffect(()=>{if(!x&&!w)return;function N(f){f.preventDefault(),f.returnValue=!0}function v(f){if(f.defaultPrevented||f.ctrlKey||f.metaKey||f.shiftKey||f.altKey||!(f.target instanceof Element))return;const T=f.target.closest("a");T?.hash&&T.hash!==location.hash&&!confirm("Rời trang quản trị và bỏ thay đổi chưa lưu?")&&f.preventDefault()}return window.addEventListener("beforeunload",N),document.addEventListener("click",v,!0),()=>{window.removeEventListener("beforeunload",N),document.removeEventListener("click",v,!0)}},[x,w]);async function A(){if(!(!t||!x||p||w)){r(!0),C(""),G("");try{i(await t.publish(u,o)),a(u),G("Đã lưu trên GitHub. Lớp học sẽ cập nhật sau khi GitHub Pages xuất bản.")}catch(N){C(te(N))}finally{r(!1)}}}return e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"admin-intro",children:[e.jsxs("div",{children:[e.jsx("small",{children:t?"Đã kết nối GitHub":"Xem thử · Thay đổi chỉ ở màn hình này"}),e.jsx("h1",{children:"Quản trị lớp học"})]}),e.jsxs("button",{className:"secondary",disabled:p,onClick:()=>{(!x&&!w||confirm("Rời trình chỉnh sửa và bỏ thay đổi chưa lưu?"))&&l()},children:[e.jsx(ce,{}),t?"Đăng xuất":"Thoát xem thử"]})]}),e.jsxs("div",{className:"admin-toolbar",children:[e.jsx("div",{className:"group-picker",children:["Bài học","Homework","Buổi học","Học viên"].map((N,v)=>e.jsxs("button",{disabled:!!w,"aria-pressed":v===h,onClick:()=>b(v),children:[v===0?e.jsx(Ge,{}):v===1?e.jsx(ne,{}):v===2?e.jsx(z,{}):e.jsx(J,{}),N]},v))}),e.jsxs("div",{children:[x&&e.jsx("button",{className:"text",disabled:p||!!w,onClick:()=>{d(s),C("")},children:"Hoàn tác"}),(h!==3||x)&&e.jsxs("button",{className:"primary",onClick:A,disabled:!t||p||!x||!!w,children:[e.jsx(tn,{}),p?"Đang lưu…":"Xuất bản"]})]})]}),D&&e.jsx("p",{role:"alert",children:D}),U&&!x&&e.jsx("p",{className:"saved-message",role:"status",children:U}),x&&t&&!w&&e.jsx("div",{role:"status",className:"dirty-message",children:"Có thay đổi chưa xuất bản."}),e.jsxs("fieldset",{className:"panel admin-panel",disabled:p,children:[h===0?e.jsx(xn,{data:u,change:d}):h===1?e.jsx(jn,{data:u,change:d,editing:k,edit:_}):h===2?e.jsx(Pe,{data:u,change:d,editing:L,edit:E}):null,e.jsx("div",{hidden:h!==3,children:e.jsx(ye,{data:u,preview:!t})})]})]})}function bn({section:t}){const l=pe(),[c,o]=q.useState(),[i,s]=q.useState(!1),[a,u]=q.useState(""),d=location.origin==="https://thanh990522.github.io"||["localhost","127.0.0.1"].includes(location.hostname);async function p(r){if(r.preventDefault(),!d||i)return;const h=r.currentTarget.elements.namedItem("key"),b=h.value.trim();h.value="",s(!0),u("");try{o(await hn(b))}catch(k){u(te(k))}finally{s(!1)}}return t==="hoc-vien"?e.jsxs("div",{className:"admin-page",children:[e.jsxs("div",{className:"admin-intro",children:[e.jsxs("div",{children:[e.jsx("small",{children:"IELTS WITH HCT"}),e.jsx("h1",{children:"Tiến độ lớp học"})]}),e.jsxs("a",{className:"secondary",href:"#admin",children:[e.jsx(Re,{}),"Quản trị"]})]}),e.jsx("div",{className:"panel admin-panel standalone",children:e.jsx(ye,{data:l})})]}):e.jsx("div",{className:"admin-page",children:c!==void 0?e.jsx(fn,{session:c,exit:()=>o(void 0)}):e.jsxs("div",{className:"admin-gate",children:[e.jsxs("div",{className:"admin-visual",children:[e.jsx(ee,{size:48}),e.jsx("h1",{children:"Quản trị lớp học"}),e.jsx("p",{children:"IELTS with HCT"}),e.jsxs("a",{className:"student-entry",href:"#admin/hoc-vien",children:[e.jsx(J,{}),"Theo dõi học viên"]}),e.jsxs("div",{children:[e.jsx(z,{}),"Sắp xếp bài theo buổi"]}),e.jsxs("div",{children:[e.jsx(xe,{}),"Đóng mở từng bài học"]}),e.jsxs("div",{children:[e.jsx(ne,{}),"Giao bài và đặt hạn nộp"]})]}),e.jsxs("form",{onSubmit:p,autoComplete:"off",children:[e.jsxs("a",{className:"secondary narrow-entry",href:"#admin/hoc-vien",children:[e.jsx(J,{}),"Theo dõi học viên"]}),e.jsx("h2",{children:"Đăng nhập bằng GitHub"}),e.jsx("p",{children:"Dành cho người có quyền ghi vào kho khóa học."}),d&&e.jsxs(e.Fragment,{children:[e.jsxs("label",{children:["Token GitHub",e.jsx("input",{type:"password",name:"key",required:!0,autoComplete:"off",placeholder:"Fine-grained access token"})]}),e.jsx("small",{children:"Chỉ dùng trong phiên này, gửi trực tiếp đến GitHub."}),e.jsxs("details",{children:[e.jsxs("summary",{children:[e.jsx(Ze,{}),"Cách tạo token",e.jsx(ue,{})]}),e.jsxs("p",{children:["Chọn riêng kho GitHub của ",e.jsx("b",{children:"IELTS with HCT"}),", cấp quyền"," ",e.jsx("b",{children:"Contents · Read and write"})," và đặt thời hạn ngắn. Không chia sẻ token."]}),e.jsx("a",{className:"text",href:"https://github.com/settings/personal-access-tokens/new",rel:"noopener noreferrer",target:"_blank",children:"Tạo trên GitHub ↗"})]}),a&&e.jsx("p",{role:"alert",children:a}),e.jsxs("button",{className:"primary",disabled:i,children:[e.jsx(ee,{}),i?"Đang xác minh…":"Kết nối GitHub"]})]}),e.jsxs("button",{type:"button",disabled:i,className:"text",onClick:()=>o(null),children:[e.jsx(Ue,{}),"Xem thử giao diện"]})]})]})})}export{bn as default};
