// Ícones padrão da STED: um conceito, um ícone, em todos os sistemas. Fonte da página Fundamentos → Ícones e
// da tabela PrimeIcons → Lucide do guia de migração. Conceito novo: peça pela Governança.
import type { Component } from 'vue'
import {
  ArrowLeft, ArrowRight, Bell, BuildingComplex, CalendarDays, ChevronDown, ChevronRight, CircleExclamationPoint, CircleCheck,
  CircleQuestionMark, Clock, Copy, Download, EllipsisVertical, ExternalLink, Eye, FileText, Folder, Funnel, House,
  Info, LayoutDashboard, Lock, LogIn, LogOut, Mail, Menu, Paperclip, Pencil, Phone, Plus, Printer, RefreshCw, Save,
  Search, Settings, Share2, Trash, TriangleExclamationPoint, Upload, User, Users, X,
} from '@lucide/vue'

export interface IconeSted {
  conceito: string
  nome: string // nome do componente Lucide
  icone: Component
  grupo: 'Ações' | 'Navegação' | 'Estados' | 'Objetos'
  primeicons?: string
  /** outras palavras para a busca */
  termos?: string
}

export const iconesSted: IconeSted[] = [
  { grupo: 'Ações', conceito: 'Adicionar, novo', nome: 'Plus', icone: Plus, primeicons: 'pi-plus', termos: 'incluir criar mais' },
  { grupo: 'Ações', conceito: 'Editar', nome: 'Pencil', icone: Pencil, primeicons: 'pi-pencil', termos: 'alterar lápis' },
  { grupo: 'Ações', conceito: 'Excluir', nome: 'Trash', icone: Trash, primeicons: 'pi-trash', termos: 'apagar remover lixeira' },
  { grupo: 'Ações', conceito: 'Salvar', nome: 'Save', icone: Save, primeicons: 'pi-save', termos: 'gravar disquete' },
  { grupo: 'Ações', conceito: 'Fechar, cancelar, remover da lista', nome: 'X', icone: X, primeicons: 'pi-times', termos: 'xis limpar' },
  { grupo: 'Ações', conceito: 'Buscar', nome: 'Search', icone: Search, primeicons: 'pi-search', termos: 'pesquisar lupa procurar' },
  { grupo: 'Ações', conceito: 'Filtrar', nome: 'Funnel', icone: Funnel, primeicons: 'pi-filter', termos: 'funil' },
  { grupo: 'Ações', conceito: 'Baixar', nome: 'Download', icone: Download, primeicons: 'pi-download', termos: 'download exportar' },
  { grupo: 'Ações', conceito: 'Enviar arquivo', nome: 'Upload', icone: Upload, primeicons: 'pi-upload', termos: 'upload anexar importar' },
  { grupo: 'Ações', conceito: 'Imprimir', nome: 'Printer', icone: Printer, primeicons: 'pi-print', termos: 'impressora' },
  { grupo: 'Ações', conceito: 'Copiar', nome: 'Copy', icone: Copy, primeicons: 'pi-copy', termos: 'duplicar' },
  { grupo: 'Ações', conceito: 'Visualizar', nome: 'Eye', icone: Eye, primeicons: 'pi-eye', termos: 'ver olho detalhes mostrar' },
  { grupo: 'Ações', conceito: 'Compartilhar', nome: 'Share2', icone: Share2, primeicons: 'pi-share-alt' },
  { grupo: 'Ações', conceito: 'Atualizar, recarregar', nome: 'RefreshCw', icone: RefreshCw, primeicons: 'pi-refresh', termos: 'sincronizar tentar de novo' },
  { grupo: 'Ações', conceito: 'Mais ações', nome: 'EllipsisVertical', icone: EllipsisVertical, primeicons: 'pi-ellipsis-v', termos: 'menu três pontos opções' },
  { grupo: 'Ações', conceito: 'Configurações', nome: 'Settings', icone: Settings, primeicons: 'pi-cog', termos: 'engrenagem ajustes preferências' },
  { grupo: 'Ações', conceito: 'Entrar', nome: 'LogIn', icone: LogIn, primeicons: 'pi-sign-in', termos: 'login acessar' },
  { grupo: 'Ações', conceito: 'Sair', nome: 'LogOut', icone: LogOut, primeicons: 'pi-sign-out', termos: 'logout' },
  { grupo: 'Navegação', conceito: 'Voltar', nome: 'ArrowLeft', icone: ArrowLeft, primeicons: 'pi-arrow-left', termos: 'seta anterior' },
  { grupo: 'Navegação', conceito: 'Avançar, continuar', nome: 'ArrowRight', icone: ArrowRight, primeicons: 'pi-arrow-right', termos: 'seta próximo' },
  { grupo: 'Navegação', conceito: 'Abrir item, ir para', nome: 'ChevronRight', icone: ChevronRight, primeicons: 'pi-chevron-right', termos: 'seta' },
  { grupo: 'Navegação', conceito: 'Expandir, abrir lista', nome: 'ChevronDown', icone: ChevronDown, primeicons: 'pi-chevron-down', termos: 'seta dropdown' },
  { grupo: 'Navegação', conceito: 'Menu', nome: 'Menu', icone: Menu, primeicons: 'pi-bars', termos: 'hambúrguer' },
  { grupo: 'Navegação', conceito: 'Início', nome: 'House', icone: House, primeicons: 'pi-home', termos: 'casa home' },
  { grupo: 'Navegação', conceito: 'Painel', nome: 'LayoutDashboard', icone: LayoutDashboard, primeicons: 'pi-th-large', termos: 'dashboard' },
  { grupo: 'Navegação', conceito: 'Abre em outro site', nome: 'ExternalLink', icone: ExternalLink, primeicons: 'pi-external-link', termos: 'link externo nova aba' },
  { grupo: 'Estados', conceito: 'Sucesso', nome: 'CircleCheck', icone: CircleCheck, primeicons: 'pi-check-circle', termos: 'ok concluído confirmado' },
  { grupo: 'Estados', conceito: 'Erro', nome: 'CircleExclamationPoint', icone: CircleExclamationPoint, primeicons: 'pi-times-circle', termos: 'falha problema' },
  { grupo: 'Estados', conceito: 'Atenção', nome: 'TriangleExclamationPoint', icone: TriangleExclamationPoint, primeicons: 'pi-exclamation-triangle', termos: 'alerta aviso cuidado' },
  { grupo: 'Estados', conceito: 'Informação', nome: 'Info', icone: Info, primeicons: 'pi-info-circle', termos: 'saiba mais' },
  { grupo: 'Estados', conceito: 'Ajuda', nome: 'CircleQuestionMark', icone: CircleQuestionMark, primeicons: 'pi-question-circle', termos: 'dúvida interrogação' },
  { grupo: 'Estados', conceito: 'Pendente, prazo', nome: 'Clock', icone: Clock, primeicons: 'pi-clock', termos: 'relógio aguardando hora' },
  { grupo: 'Estados', conceito: 'Bloqueado, restrito', nome: 'Lock', icone: Lock, primeicons: 'pi-lock', termos: 'cadeado senha' },
  { grupo: 'Objetos', conceito: 'Pessoa, perfil', nome: 'User', icone: User, primeicons: 'pi-user', termos: 'usuário conta' },
  { grupo: 'Objetos', conceito: 'Pessoas, equipe', nome: 'Users', icone: Users, primeicons: 'pi-users', termos: 'usuários grupo' },
  { grupo: 'Objetos', conceito: 'Documento', nome: 'FileText', icone: FileText, primeicons: 'pi-file', termos: 'arquivo pdf' },
  { grupo: 'Objetos', conceito: 'Pasta', nome: 'Folder', icone: Folder, primeicons: 'pi-folder', termos: 'diretório' },
  { grupo: 'Objetos', conceito: 'Anexo', nome: 'Paperclip', icone: Paperclip, primeicons: 'pi-paperclip', termos: 'clipe' },
  { grupo: 'Objetos', conceito: 'Data', nome: 'CalendarDays', icone: CalendarDays, primeicons: 'pi-calendar', termos: 'calendário dia agenda' },
  { grupo: 'Objetos', conceito: 'E-mail', nome: 'Mail', icone: Mail, primeicons: 'pi-envelope', termos: 'email envelope mensagem' },
  { grupo: 'Objetos', conceito: 'Telefone', nome: 'Phone', icone: Phone, primeicons: 'pi-phone', termos: 'contato' },
  { grupo: 'Objetos', conceito: 'Unidade, órgão', nome: 'BuildingComplex', icone: BuildingComplex, primeicons: 'pi-building', termos: 'prédio setor' },
  { grupo: 'Objetos', conceito: 'Notificações', nome: 'Bell', icone: Bell, primeicons: 'pi-bell', termos: 'sino avisos' },
]
