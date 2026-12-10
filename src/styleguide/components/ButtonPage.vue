<script setup lang="ts">
import { ref } from 'vue'
import { Download, Plus, Trash2, Pencil } from '@lucide/vue'
import { Button } from '@/components/ui/button'
import { Spinner } from '@/components/ui/spinner'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import ComponentDoc from '../doc/ComponentDoc.vue'
import CodeBlock from '../doc/CodeBlock.vue'
import DoDont from '../doc/DoDont.vue'

const salvando = ref(false)
function salvar() {
  salvando.value = true
  setTimeout(() => (salvando.value = false), 1500)
}

const variantes = [
  { v: 'default', uso: 'A ação principal da tela ou da janela. Uma por área.' },
  { v: 'outline', uso: 'Ações secundárias ao lado da principal (Cancelar, Voltar, Exportar).' },
  { v: 'secondary', uso: 'Ações secundárias em superfícies com fundo (cartões, barras).' },
  { v: 'ghost', uso: 'Ações de baixa ênfase em linhas de tabela e barras de ferramentas.' },
  { v: 'destructive', uso: 'Excluir, cancelar inscrição: sempre com confirmação.' },
  { v: 'link', uso: 'Ação que parece link, dentro de texto.' },
] as const

const codigo = `<script setup lang="ts">
import { Plus, Pencil } from '@lucide/vue'
import { Button } from '@/components/ui/button'
import { Spinner } from '@/components/ui/spinner'
<\/script>

<template>
  <Button><Plus /> Novo curso</Button>
  <Button variant="outline">Cancelar</Button>

  <!-- carregando: desabilita e troca o ícone -->
  <Button :disabled="salvando"><Spinner v-if="salvando" /> {{ salvando ? 'Salvando…' : 'Salvar' }}</Button>

  <!-- só ícone: aria-label obrigatório -->
  <Button variant="ghost" size="icon" aria-label="Editar curso"><Pencil /></Button>

  <!-- link com aparência de botão -->
  <Button as-child><RouterLink to="/cursos/novo">Novo curso</RouterLink></Button>
</template>`
</script>

<template>
  <ComponentDoc
    titulo="Botão"
    grupo="Formulários"
    status="estavel"
    primevue="Button"
    descricao="Dispara uma ação: salvar, enviar, abrir uma janela. Seis variantes por ênfase e tamanhos de 24 a 40 px."
  >
    <template #exemplo>
      <div class="flex flex-col gap-6">
        <div class="flex flex-wrap items-center gap-3">
          <Button><Plus /> Novo curso</Button>
          <Button variant="outline"><Download /> Exportar</Button>
          <Button variant="secondary">Secundário</Button>
          <Button variant="ghost">Fantasma</Button>
          <Button variant="destructive"><Trash2 /> Excluir</Button>
          <Button variant="link">Ver detalhes</Button>
        </div>
        <div class="flex flex-wrap items-center gap-3">
          <Button size="xs">Extra pequeno</Button>
          <Button size="sm">Pequeno</Button>
          <Button>Padrão</Button>
          <Button size="lg">Grande</Button>
          <Tooltip>
            <TooltipTrigger as-child>
              <Button variant="outline" size="icon" aria-label="Editar curso"><Pencil /></Button>
            </TooltipTrigger>
            <TooltipContent>Editar curso</TooltipContent>
          </Tooltip>
          <Button :disabled="salvando" @click="salvar"><Spinner v-if="salvando" /> {{ salvando ? 'Salvando…' : 'Salvar' }}</Button>
          <Button disabled>Desabilitado</Button>
        </div>
      </div>
    </template>

    <template #uso>
      <section>
        <h2>Variantes</h2>
        <table>
          <thead><tr><th>Variante</th><th>Quando usar</th></tr></thead>
          <tbody>
            <tr v-for="x in variantes" :key="x.v"><td><code>{{ x.v }}</code></td><td>{{ x.uso }}</td></tr>
          </tbody>
        </table>
      </section>
      <section>
        <h2>Boas práticas</h2>
        <DoDont
          :faca="['Verbo no infinitivo que diz o resultado: “Salvar curso”, “Enviar inscrição”.', 'Uma ação principal (default) por área; as outras em outline.', 'Na janela e no fim do formulário: principal à direita, Cancelar à esquerda dela.', 'Mostrar o carregamento no próprio botão e impedir clique duplo.']"
          :evite="['“OK”, “Clique aqui”, “Sim/Não” como texto.', 'Botão para navegar entre páginas: use link (ou Button as-child com RouterLink).', 'Desabilitar sem explicar o motivo: prefira deixar habilitado e mostrar o erro.', 'Várias ações principais lado a lado.']"
        />
      </section>
    </template>

    <template #estilo>
      <section>
        <h2>Tamanhos</h2>
        <table>
          <thead><tr><th>Tamanho</th><th>Altura</th><th>Uso</th></tr></thead>
          <tbody>
            <tr><td><code>xs</code> / <code>icon-xs</code></td><td>24 px</td><td>Dentro de campos (limpar, abrir)</td></tr>
            <tr><td><code>sm</code> / <code>icon-sm</code></td><td>32 px</td><td>Tabelas, barras densas</td></tr>
            <tr><td><code>default</code> / <code>icon</code></td><td>36 px</td><td>Padrão</td></tr>
            <tr><td><code>lg</code> / <code>icon-lg</code></td><td>40 px</td><td>Telas públicas e de celular</td></tr>
          </tbody>
        </table>
        <p>Ícones Lucide de 16 px à esquerda do texto. Foco: anel <code>ring</code> de 3 px. Cantos <code>rounded-md</code>.</p>
      </section>
    </template>

    <template #codigo>
      <section>
        <h2>Instalação</h2>
        <CodeBlock codigo="npx shadcn-vue@2.9.0 add $DS/r/sted-button.json" />
      </section>
      <section>
        <h2>Uso</h2>
        <CodeBlock :codigo="codigo" />
      </section>
      <section>
        <h2>Propriedades</h2>
        <table>
          <thead><tr><th>Nome</th><th>Valores</th></tr></thead>
          <tbody>
            <tr><td><code>variant</code></td><td><code>default</code> · <code>outline</code> · <code>secondary</code> · <code>ghost</code> · <code>destructive</code> · <code>link</code></td></tr>
            <tr><td><code>size</code></td><td><code>xs</code> · <code>sm</code> · <code>default</code> · <code>lg</code> · <code>icon-xs</code> · <code>icon-sm</code> · <code>icon</code> · <code>icon-lg</code></td></tr>
            <tr><td><code>as-child</code></td><td>Aplica o visual no filho (RouterLink, <code>a</code>)</td></tr>
          </tbody>
        </table>
      </section>
    </template>

    <template #acessibilidade>
      <section>
        <h2>O que o componente já faz</h2>
        <ul class="lista">
          <li>É um <code>button</code> nativo: <kbd>Enter</kbd> e <kbd>Espaço</kbd> funcionam; foco visível.</li>
          <li>Contraste de texto acima de 4,5:1 em todas as variantes.</li>
        </ul>
      </section>
      <section>
        <h2>O que a tela precisa fazer</h2>
        <ul class="lista">
          <li><code>aria-label</code> em botão só de ícone (e, de preferência, uma dica com o mesmo texto).</li>
          <li><code>type="submit"</code> só no botão principal do formulário; os outros <code>type="button"</code>.</li>
          <li>Ao terminar uma ação, avise com Toast ou mensagem perto do botão.</li>
        </ul>
      </section>
    </template>
  </ComponentDoc>
</template>
