// Run the shipped Apps Script against a small in-memory version of the Google services it calls.
import vm from 'node:vm'
import { readFileSync } from 'node:fs'
import { createHash, randomUUID } from 'node:crypto'
import assert from 'node:assert/strict'
export function fixture() {
  const rows = [],
    props = new Map()
  let locked = false
  const sheet = {
    appendRow: (r) => rows.push([...r]),
    getLastRow: () => rows.length,
    deleteRow: (i) => rows.splice(i - 1, 1),
    setFrozenRows() {},
    hideColumns() {},
    setColumnWidth() {},
    getRange(i, j, n = 1, m = 1) {
      return {
        setBackground() {
          return this
        },
        setFontColor() {
          return this
        },
        getValues() {
          return rows.slice(i - 1, i - 1 + n).map((row) => row.slice(j - 1, j - 1 + m))
        },
        setValues(entries) {
          entries.forEach((entry, k) => rows[i - 1 + k].splice(j - 1, m, ...entry))
        },
        setValue(v) {
          rows[i - 1][j - 1] = v
        },
      }
    },
  }
  const file = {
    getSheetByName: () => (rows.length ? sheet : null),
    getId: () => 'private',
    insertSheet: () => sheet,
  }
  const context = vm.createContext({
    PropertiesService: {
      getScriptProperties: () => ({
        getProperty: (k) => props.get(k),
        setProperty: (k, v) => props.set(k, v),
      }),
    },
    SpreadsheetApp: {
      flush() {},
      getActiveSpreadsheet: () => file,
      openById: (id) => {
        assert.equal(id, 'private')
        return file
      },
      getUi: () => ({ showModalDialog() {}, alert: () => true, ButtonSet: {}, Button: { YES: true } }),
    },
    HtmlService: {
      createHtmlOutput: () => ({
        setWidth() {
          return this
        },
        setHeight() {
          return this
        },
      }),
    },
    LockService: {
      getScriptLock: () => ({
        tryLock() {
          return (locked = true)
        },
        hasLock: () => locked,
        waitLock() {
          locked = true
        },
        releaseLock() {
          locked = false
        },
      }),
    },
    ContentService: {
      MimeType: { JSON: 'application/json' },
      createTextOutput: (s) => ({ setMimeType: () => s }),
    },
    Utilities: {
      getUuid: randomUUID,
      computeDigest: (_, s) => [...createHash('sha256').update(s).digest()],
      DigestAlgorithm: {},
      Charset: {},
    },
  })
  vm.runInContext(readFileSync(new URL('../apps-script/Code.gs', import.meta.url), 'utf8'), context)
  context.setupHCT()
  return {
    rows,
    props,
    ctx: context,
    steps: vm.runInContext('Array.from(VALID)', context),
    post: (body) => JSON.parse(context.doPost({ postData: { contents: JSON.stringify(body) } })),
  }
}
