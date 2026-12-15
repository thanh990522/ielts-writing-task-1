// Run after building. Use the same parent for the subsequent non-forced push.
import { execFileSync } from 'node:child_process'
import { readFileSync, writeFileSync } from 'node:fs'
import { validate } from '../src/classroom.ts'
const git = (...args) => execFileSync('git', args, { encoding: 'utf8' })
const parent = git('rev-parse', '--verify', 'origin/gh-pages^{commit}').trim()
const existing = git('ls-tree', '--name-only', parent, '--', 'classroom.json').trim()
const settings = existing
  ? git('show', parent + ':classroom.json')
  : readFileSync('public/classroom.json', 'utf8')
validate(JSON.parse(settings))
writeFileSync('dist/classroom.json', settings)
writeFileSync('dist/.nojekyll', '')
console.log(parent)
