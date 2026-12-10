<script setup lang="ts">
import { ref } from 'vue'
import { BookOpen, FileText, LayoutDashboard, LogOut, Search, Settings, Users } from '@lucide/vue'
import { toast } from 'vue-sonner'
import { Button } from '@/components/ui/button'
import { CommandPalette, type GrupoBuscaRapida } from '@/components/sted/command-palette'
import ComponentDoc from '../doc/ComponentDoc.vue'
import CodeBlock from '../doc/CodeBlock.vue'
import DoDont from '../doc/DoDont.vue'

const aberto = ref(false)
const aviso = (t: string) => () => toast(`Exemplo: abriria “${t}”`)
const grupos: GrupoBuscaRapida[] = [
  {
    titulo: 'Telas',
    itens: [
      { id: 'painel', rotulo: 'Painel', icone: LayoutDashboard, acao: aviso('Painel'), termos: 'inicio dashboard' },
      { id: 'cursos', rotulo: 'Cursos', descricao: 'Cadastros', icone: BookOpen, acao: aviso('Cursos') },
      { id: 'usuarios', rotulo: 'Usuários', descricao: 'Administração', icone: Users, acao: aviso('Usuários'), termos: 'pessoas perfis acesso' },
      { id: 'modelos', rotulo: 'Modelos de documento', descricao: 'Administração', icone: FileText, acao: aviso('Modelos') },
    ],
  },
  {
    titulo: 'Ações',
    itens: [
      { id: 'config', rotulo: 'Preferências', icone: Settings, acao: aviso('Preferências') },
      { id: 'sair', rotulo: 'Sair do sistema', icone: LogOut, acao: aviso('Sair'), termos: 'logout' },
    ],
  },
]
const mac = typeof navigator !== 'undefined' && /Mac/.test(navigator.platform)

const codigo = `<!-- no layout do sistema (uma vez) -->
<script setup lang="ts">
import { ref } from 'vue'
import { BookOpen, Users } from '@lucide/vue'
import { CommandPalette, type GrupoBuscaRapida } from '@/components/sted/command-palette'

const aberto = ref(false)
const grupos: GrupoBuscaRapida[] = [
  { titulo: 'Telas', itens: [
    { id: 'cursos', rotulo: 'Cursos', icone: BookOpen, href: '/cursos' },
    { id: 'usuarios', rotulo: 'Usuários', icone: Users, href: '/admin/usuarios', termos: 'pessoas perfis' },
  ] },
]
<\/script>

<template>
  <Button variant="outline" @click="aberto = true">Buscar <kbd>Ctrl K</kbd></Button>
  <CommandPalette v-model:open="aberto" :grupos="grupos" />
</template>`
</script>

<template>
  <ComponentDoc
    titulo="Busca rápida"
    grupo="Navegação e estrutura"
    status="novo"
    descricao="Janela de busca que abre com Ctrl+K de qualquer tela: digita-se parte do nome de uma tela ou ação e Enter abre."
  >
    <template #exemplo>
      <div class="flex flex-col items-start gap-3">
        <Button variant="outline" class="w-72 justify-start text-muted-foreground" @click="aberto = true">
          <Search /> Buscar telas e ações…
          <kbd class="ml-auto rounded border border-border bg-muted px-1.5 font-sans text-xs">{{ mac ? '⌘' : 'Ctrl' }} K</kbd>
        </Button>
        <p class="text-sm text-muted-foreground">Clique no botão ou aperte {{ mac ? '⌘' : 'Ctrl' }}+K. Teste “perfis” ou “usuarios”.</p>
        <CommandPalette v-model:open="aberto" :grupos="grupos" />
      </div>
    </template>

    <template #uso>
      <section>
        <h2>Quando usar</h2>
        <ul class="lista">
          <li>Sistemas com muitas telas (mais de ~15), em que o menu fica longo.</li>
          <li>Pessoas que usam o sistema todo dia e preferem o teclado.</li>
        </ul>
        <h3>Quando não usar</h3>
        <ul class="lista">
          <li>Como única forma de navegar: o menu lateral continua.</li>
          <li>Busca de registros (alunos, processos): é busca da tela, com resultados em tabela.</li>
        </ul>
      </section>
      <section>
        <h2>Boas práticas</h2>
        <DoDont
          :faca="['Botão visível no cabeçalho com o atalho escrito.', 'Sinônimos e siglas em termos (ex.: “perfis” encontra Usuários).', 'Mostrar só as telas que a pessoa pode abrir.']"
          :evite="['Ações destrutivas sem confirmação.', 'Mais de ~30 itens sem grupos.']"
        />
      </section>
    </template>

    <template #estilo>
      <section>
        <h2>Visual</h2>
        <p>Janela centralizada (largura até 576 px) com campo de busca grande no topo, grupos com título em <code>muted-foreground</code> e itens com ícone, nome e local (à direita). O item destacado usa <code>accent</code>.</p>
      </section>
    </template>

    <template #codigo>
      <section>
        <h2>Instalação</h2>
        <CodeBlock codigo="npx shadcn-vue@2.9.0 add $DS/r/sted-command-palette.json" />
      </section>
      <section>
        <h2>Uso</h2>
        <CodeBlock :codigo="codigo" titulo="SistemaLayout.vue" />
      </section>
      <section>
        <h2>Item</h2>
        <table>
          <thead><tr><th>Campo</th><th>Descrição</th></tr></thead>
          <tbody>
            <tr><td><code>id</code>, <code>rotulo</code></td><td>Identificador e nome</td></tr>
            <tr><td><code>href</code> ou <code>acao</code></td><td>Rota a abrir ou função</td></tr>
            <tr><td><code>descricao</code>, <code>icone</code></td><td>Local (à direita) e ícone Lucide</td></tr>
            <tr><td><code>termos</code></td><td>Palavras extras que encontram o item</td></tr>
          </tbody>
        </table>
      </section>
    </template>

    <template #acessibilidade>
      <section>
        <h2>O que o componente já faz</h2>
        <ul class="lista">
          <li>Janela com título e instrução para o leitor de tela; foco vai para o campo ao abrir e volta ao botão ao fechar.</li>
          <li><kbd>↑</kbd> <kbd>↓</kbd> escolhem, <kbd>Enter</kbd> abre, <kbd>Esc</kbd> fecha. Busca sem acento.</li>
        </ul>
      </section>
      <section>
        <h2>O que a tela precisa fazer</h2>
        <ul class="lista"><li>Ter o botão visível: atalho de teclado sozinho não é descoberto por ninguém.</li></ul>
      </section>
    </template>
  </ComponentDoc>
</template>
