// Acesso tipado ao tokens.json (fonte da verdade) para as páginas de documentação.
import raw from '../../tokens/tokens.json'

type Token = { $value: unknown; $description?: string }
type Group = Record<string, Token>

const isToken = ([k]: [string, unknown]) => !k.startsWith('$')

function resolve(value: unknown): string {
  if (typeof value !== 'string') return String(value)
  const m = value.match(/^\{(.+)\}$/)
  if (!m) return value
  const node = m[1]!.split('.').reduce<any>((n, k) => n?.[k], raw)
  return resolve(node?.$value)
}

export interface ColorToken {
  name: string
  value: string
  ref?: string
  description?: string
}

const toList = (group: Group): ColorToken[] =>
  (Object.entries(group) as [string, Token][]).filter(isToken).map(([name, t]) => ({
    name,
    value: resolve(t.$value),
    ref: typeof t.$value === 'string' && t.$value.startsWith('{') ? t.$value.slice(1, -1).split('.').pop() : undefined,
    description: t.$description,
  }))

export const baseColors = toList(raw.color.base as unknown as Group)
export const semanticColors = toList(raw.color.semantic as unknown as Group)

export const version = raw.$description
