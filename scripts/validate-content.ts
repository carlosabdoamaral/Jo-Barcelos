// Valida content/site.json e design/tokens.json contra os schemas e as regras invioláveis.
import { readFileSync } from 'node:fs'
import Ajv from 'ajv'

const read = (p: string) => JSON.parse(readFileSync(p, 'utf8'))
const ajv = new Ajv({ allErrors: true })
let ok = true

for (const [data, schema] of [
  ['content/site.json', 'schemas/site.schema.json'],
  ['design/tokens.json', 'schemas/tokens.schema.json'],
]) {
  const validate = ajv.compile(read(schema))
  if (!validate(read(data))) {
    ok = false
    console.error(`${data} inválido:`)
    for (const e of validate.errors ?? []) console.error(`  ${e.instancePath || '/'} ${e.message}`)
  }
}

const raw = readFileSync('content/site.json', 'utf8')
if (raw.includes('\u2014')) {
  ok = false
  console.error('content/site.json contém travessão (\u2014). Regra inviolável.')
}
if (/lorem ipsum/i.test(raw)) {
  ok = false
  console.error('content/site.json contém lorem ipsum.')
}

if (!ok) process.exit(1)
console.log('Conteúdo válido')
