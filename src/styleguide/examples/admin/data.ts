// Dados fictícios do exemplo do admin (compartilhados entre as telas)
import { ref } from 'vue'

export type TipoDocumento = 'Declaração' | 'Ofício' | 'Relatório'
export const tiposDocumento: TipoDocumento[] = ['Declaração', 'Ofício', 'Relatório']

// Campos que um modelo de documento pode pedir ao usuário
export const metadadosDisponiveis = [
  'Nome completo', 'Nome social', 'CPF', 'Matrícula', 'E-mail institucional', 'Telefone', 'Data de nascimento',
  'Vínculo', 'Cargo ou função', 'Setor', 'Unidade', 'Campus', 'Curso', 'Período de referência', 'Data de início',
  'Data de término', 'Carga horária', 'Finalidade', 'Assunto', 'Justificativa', 'Destinatário', 'Número do processo',
  'Assinatura do solicitante', 'Assinatura da chefia', 'Local e data', 'Observações', 'Anexos', 'Referências',
] as const

export interface Template {
  id: number
  nome: string
  tipo: TipoDocumento
  descricao: string
  ativo: boolean
  criadoEm: string
  atualizadoEm: string
  trabalhos: number
  metadados: string[]
}

const todos = [...metadadosDisponiveis]
export const templates = ref<Template[]>([
  { id: 1, nome: 'Declaração de vínculo', tipo: 'Declaração', descricao: 'Declaração institucional com cabeçalho e assinatura', ativo: true, criadoEm: '2025-03-10', atualizadoEm: '2026-08-02', trabalhos: 132, metadados: todos },
  { id: 2, nome: 'Ofício padrão', tipo: 'Ofício', descricao: 'Ofício com destinatário e número do processo', ativo: true, criadoEm: '2025-04-22', atualizadoEm: '2026-05-14', trabalhos: 41, metadados: todos.filter((m) => !['Nome social', 'Data de nascimento', 'Carga horária', 'Período de referência', 'Curso'].includes(m)) },
  { id: 3, nome: 'Relatório de atividades', tipo: 'Relatório', descricao: 'Relatório com período e anexos', ativo: true, criadoEm: '2025-09-01', atualizadoEm: '2025-09-01', trabalhos: 17, metadados: todos.filter((m) => !m.startsWith('Assinatura')) },
  { id: 4, nome: 'Declaração (modelo antigo)', tipo: 'Declaração', descricao: 'Modelo anterior, mantido para consulta', ativo: false, criadoEm: '2023-02-15', atualizadoEm: '2024-11-30', trabalhos: 0, metadados: todos },
])

export type Perfil = 'Aluno' | 'Professor' | 'Coordenador' | 'Administrador'
export const perfis: Perfil[] = ['Aluno', 'Professor', 'Coordenador', 'Administrador']

export interface Usuario {
  id: number
  nome: string
  email: string
  perfil: Perfil
  curso: string
}

const nomes = ['Ana', 'Bruno', 'Carla', 'Diego', 'Elisa', 'Fábio', 'Gabriela', 'Henrique', 'Isabela', 'Júlio', 'Larissa', 'Marcos', 'Natália', 'Otávio', 'Paula', 'Rafael', 'Sofia', 'Tiago']
const sobrenomes = ['Silva', 'Souza', 'Costa', 'Pereira', 'Lima', 'Ramos', 'Araújo', 'Mendes']
const cursos = ['Ciência da Computação', 'Engenharia Elétrica', 'Design', 'Letras', 'Direito']
const sem = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()

export const usuarios = ref<Usuario[]>(
  Array.from({ length: 46 }, (_, i) => {
    const nome = `${nomes[i % nomes.length]} ${sobrenomes[(i * 3) % sobrenomes.length]}`
    const perfil: Perfil = i % 9 === 0 ? 'Professor' : i % 17 === 0 ? 'Coordenador' : i === 1 ? 'Administrador' : 'Aluno'
    const dominio = perfil === 'Aluno' ? 'discente.ufma.br' : 'ufma.br'
    return { id: i + 1, nome, email: `${sem(nome).replace(' ', '.')}${i}@${dominio}`, perfil, curso: cursos[i % cursos.length]! }
  }),
)

export const fmtData = (iso: string) => new Date(iso + 'T12:00:00').toLocaleDateString('pt-BR')
