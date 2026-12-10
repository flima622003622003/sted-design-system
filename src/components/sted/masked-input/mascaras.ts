// STED: máscaras brasileiras e validação de CPF/CNPJ.
// Padrão: # = dígito, A = letra, * = letra ou dígito. Outros caracteres são fixos (pontos, traços, barras).

export type TipoMascara = 'cpf' | 'cnpj' | 'cpf-cnpj' | 'telefone' | 'cep' | 'data'

/** Padrões prontos. Telefone muda sozinho entre fixo (8 dígitos) e celular (9). */
export const mascaras: Record<TipoMascara, string | ((digitos: string) => string)> = {
  cpf: '###.###.###-##',
  cnpj: '##.###.###/####-##',
  'cpf-cnpj': (d) => (d.length > 11 ? '##.###.###/####-##' : '###.###.###-##'),
  telefone: (d) => (d.length > 10 ? '(##) #####-####' : '(##) ####-####'),
  cep: '#####-###',
  data: '##/##/####',
}

const aceita = (c: string, regra: string) =>
  regra === '#' ? /\d/.test(c) : regra === 'A' ? /[a-zA-Z]/.test(c) : regra === '*' ? /[a-zA-Z0-9]/.test(c) : false

/** Só os caracteres que contam (sem os fixos da máscara). */
export const limpar = (valor: string) => valor.replace(/[^a-zA-Z0-9]/g, '')

/** Aplica o padrão ao valor (aceita valor já formatado ou limpo). */
export function aplicarMascara(valor: string, padrao: string): string {
  const brutos = limpar(valor)
  let saida = ''
  let i = 0
  for (const regra of padrao) {
    if (i >= brutos.length) break
    if (regra === '#' || regra === 'A' || regra === '*') {
      // pula caracteres que não servem para esta posição
      while (i < brutos.length && !aceita(brutos[i], regra)) i++
      if (i >= brutos.length) break
      saida += regra === 'A' ? brutos[i].toUpperCase() : brutos[i]
      i++
    } else {
      saida += regra
    }
  }
  return saida
}

export const padraoDe = (mascara: TipoMascara | string, valor: string) => {
  const m = mascara in mascaras ? mascaras[mascara as TipoMascara] : mascara
  return typeof m === 'function' ? m(limpar(valor)) : m
}

/** Quantidade de caracteres (sem os fixos) que o padrão exige. */
export const tamanhoDe = (padrao: string) => [...padrao].filter((c) => '#A*'.includes(c)).length

// ---------- validação ----------
export function validarCpf(valor: string): boolean {
  const d = limpar(valor)
  if (d.length !== 11 || /^(\d)\1+$/.test(d)) return false
  const digito = (n: number) => {
    let soma = 0
    for (let i = 0; i < n; i++) soma += Number(d[i]) * (n + 1 - i)
    const resto = (soma * 10) % 11
    return resto === 10 ? 0 : resto
  }
  return digito(9) === Number(d[9]) && digito(10) === Number(d[10])
}

export function validarCnpj(valor: string): boolean {
  const d = limpar(valor)
  if (d.length !== 14 || /^(\d)\1+$/.test(d)) return false
  const digito = (n: number) => {
    const pesos = n === 12 ? [5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2] : [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2]
    const soma = pesos.reduce((s, p, i) => s + Number(d[i]) * p, 0)
    const resto = soma % 11
    return resto < 2 ? 0 : 11 - resto
  }
  return digito(12) === Number(d[12]) && digito(13) === Number(d[13])
}
