// Menu do sistema de exemplo. "Sair" fica no menu da conta.
import { CircleQuestionMark, FileText, LayoutDashboard, Settings, Video } from '@lucide/vue'
import type { NavGroup, SystemUser } from '@/components/sted/layout'

export const base = '/exemplo/admin'

export const adminGroups: NavGroup[] = [
  {
    items: [
      { title: 'Administração', to: `${base}/administracao`, icon: Settings },
      { title: 'Dashboard', to: `${base}/dashboard`, icon: LayoutDashboard },
      { title: 'Editais', to: `${base}/editais/inscricao`, icon: FileText },
      { title: 'Tutoriais', to: `${base}/tutoriais`, icon: Video },
      { title: 'Ajuda', to: `${base}/ajuda`, icon: CircleQuestionMark },
    ],
  },
]

export const adminUser: SystemUser = {
  name: 'Administrador STED',
  email: 'admin.sted@ufma.br',
  role: 'Administrador',
}
