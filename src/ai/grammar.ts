// Translate only the JSON schema subset used in assess.ts to llama.cpp GBNF.
// Explicit rules avoid template-specific assistant prefixes in response_format.
type Shape = {
  type?: string
  enum?: Array<number | string>
  properties?: Record<string, Shape>
  items?: Shape
  maxItems?: number
}
export function grammar(schema: Shape) {
  const literal = (text: string) => JSON.stringify(text)
  const jsonValue = (value: string | number) => literal(JSON.stringify(value))
  const rules: string[] = []
  function emit(shape: Shape): string {
    if (shape.enum) return '(' + shape.enum.map(jsonValue).join(' | ') + ')'
    if (shape.type === 'string') return 'str'
    const name = 'item' + rules.length
    const index = rules.push('') - 1
    if (shape.type === 'object' && shape.properties) {
      const fields = Object.entries(shape.properties).map(
        ([key, v]) => jsonValue(key) + ' sp ":" sp ' + emit(v),
      )
      rules[index] = name + ' ::= "{" sp ' + fields.join(' sp "," sp ') + ' sp "}"'
    } else if (shape.type === 'array' && shape.items && shape.maxItems) {
      const item = emit(shape.items)
      rules[index] =
        name +
        ' ::= "[" sp (' +
        item +
        ' (sp "," sp ' +
        item +
        '){0,' +
        (shape.maxItems - 1) +
        '} sp)? "]"'
    } else throw Error('Unknown response type')
    return name
  }
  const root = emit(schema)
  return [
    'root ::= ' + root,
    ...rules,
    'sp ::= " "?',
    'str ::= "\\"" ([^"\\\\\\x00-\\x1F] | "\\\\" ["\\\\/bfnrt])* "\\""',
  ].join('\n')
}
