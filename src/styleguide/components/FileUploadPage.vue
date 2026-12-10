<script setup lang="ts">
import { ref } from 'vue'
import { Button } from '@/components/ui/button'
import { Field, FieldDescription, FieldLabel } from '@/components/ui/field'
import { FileUpload, type ArquivoEnvio } from '@/components/sted/file-upload'
import ComponentDoc from '../doc/ComponentDoc.vue'
import CodeBlock from '../doc/CodeBlock.vue'
import DoDont from '../doc/DoDont.vue'

// Demonstração: envio simulado (o 3º arquivo falha para mostrar o erro e o "tentar de novo")
const documentos = ref<ArquivoEnvio[]>([])
const foto = ref<ArquivoEnvio[]>([])
let enviados = 0

function simularEnvio(item: ArquivoEnvio, falhar = false) {
  item.status = 'enviando'
  item.progresso = 0
  item.erro = undefined
  const passo = setInterval(() => {
    const atual = documentos.value.find((a) => a.id === item.id)
    if (!atual) return clearInterval(passo)
    atual.progresso = Math.min(100, (atual.progresso ?? 0) + 20)
    if (falhar && atual.progresso >= 60) {
      clearInterval(passo)
      atual.status = 'erro'
      atual.erro = 'Falha na conexão'
    } else if (atual.progresso >= 100) {
      clearInterval(passo)
      atual.status = 'enviado'
    }
  }, 300)
}
function enviarTodos() {
  for (const item of documentos.value.filter((a) => a.status === 'aguardando')) simularEnvio(item, ++enviados % 3 === 0)
}

const codigoBasico = `<script setup lang="ts">
import { ref } from 'vue'
import { Field, FieldDescription, FieldLabel } from '@/components/ui/field'
import { FileUpload, type ArquivoEnvio } from '@/components/sted/file-upload'

const anexos = ref<ArquivoEnvio[]>([])
<\/script>

<template>
  <Field>
    <FieldLabel for="anexos">Documentos comprobatórios</FieldLabel>
    <FileUpload id="anexos" v-model="anexos" accept=".pdf" multiple :max-mb="10" :max-arquivos="5" />
  </Field>
</template>`

const codigoEnvio = `// O componente não envia: o sistema envia e grava o estado em cada item
async function enviar(item: ArquivoEnvio) {
  item.status = 'enviando'
  item.progresso = 0
  const dados = new FormData()
  dados.append('arquivo', item.file)
  try {
    await axios.post('/api/anexos', dados, {
      onUploadProgress: (e) => { item.progresso = Math.round((e.loaded / (e.total ?? 1)) * 100) },
    })
    item.status = 'enviado'
  } catch {
    item.status = 'erro'
    item.erro = 'Não foi possível enviar. Tente de novo.'
  }
}

// <FileUpload v-model="anexos" @tentar-novamente="enviar" @recusados="(r) => console.log(r)" />`
</script>

<template>
  <ComponentDoc
    titulo="Envio de arquivo"
    grupo="Formulários"
    status="novo"
    primevue="FileUpload"
    descricao="Área para arrastar ou selecionar arquivos, com validação de tipo, tamanho e quantidade e o estado de cada envio."
  >
    <template #exemplo>
      <div class="grid gap-8 md:grid-cols-2">
        <Field>
          <FieldLabel for="demo-docs">Documentos comprobatórios</FieldLabel>
          <FileUpload
            id="demo-docs"
            v-model="documentos"
            accept=".pdf,image/*"
            multiple
            :max-mb="5"
            :max-arquivos="4"
            @tentar-novamente="(a) => simularEnvio(a)"
          />
          <div><Button :disabled="!documentos.some((a) => a.status === 'aguardando')" @click="enviarTodos">
            Enviar
          </Button></div>
        </Field>
        <Field>
          <FieldLabel for="demo-foto">Foto do documento de identidade</FieldLabel>
          <FileUpload id="demo-foto" v-model="foto" accept="image/*" :max-mb="2" />
          <FieldDescription>Um arquivo só: escolher outro substitui o anterior.</FieldDescription>
        </Field>
      </div>
    </template>

    <template #uso>
      <section>
        <h2>Quando usar</h2>
        <ul class="lista">
          <li>Anexar documentos a um pedido, cadastro ou processo (PDF, imagens, planilhas).</li>
          <li>Enviar uma foto ou um arquivo único (com <code>multiple</code> desligado, escolher outro substitui).</li>
        </ul>
        <h3>Quando não usar</h3>
        <ul class="lista">
          <li>Importar dados em massa com conferência linha a linha: faça uma tela própria de importação.</li>
          <li>Arquivos que o usuário precisa editar no sistema: use um editor, não o envio.</li>
        </ul>
      </section>
      <section>
        <h2>Comportamento</h2>
        <ul class="lista">
          <li>Arrastar e soltar ou clicar em <strong>Selecionar arquivo</strong>; pelo teclado, Tab até o campo e Enter.</li>
          <li>Arquivos fora do tipo, acima do tamanho ou além da quantidade são recusados na hora, com o motivo.</li>
          <li>Cada arquivo mostra o estado: aguardando, enviando (com barra de progresso), enviado ou erro (com
            <strong>Tentar de novo</strong>).</li>
          <li>Enviar na hora ou só ao salvar o formulário é decisão de cada tela: o componente serve aos dois.</li>
        </ul>
      </section>
      <section>
        <h2>Boas práticas</h2>
        <DoDont
          :faca="[
            'Diga antes o que é aceito: tipos e tamanho aparecem na área (montados a partir de accept e max-mb).',
            'Use rótulo que diga o que enviar: “Comprovante de residência”, não “Arquivo”.',
            'Mostre o erro do servidor no próprio arquivo (status erro + mensagem).',
          ]"
          :evite="[
            'Aceitar qualquer tipo sem necessidade: limite com accept.',
            'Esconder o limite de tamanho e só avisar depois do envio.',
            'Usar o envio de arquivo como única forma de informar dados que cabem num campo.',
          ]"
        />
      </section>
    </template>

    <template #estilo>
      <section>
        <h2>Anatomia</h2>
        <ol class="lista" style="list-style: decimal">
          <li><strong>Área de soltar</strong>: borda tracejada <code>border-input</code>; ao arrastar por cima, <code>border-primary</code> e fundo <code>bg-accent</code>.</li>
          <li><strong>Botão</strong> Selecionar arquivo (<code>variant="outline"</code>, tamanho <code>sm</code>).</li>
          <li><strong>Dica</strong>: tipos, tamanho e quantidade, em <code>text-muted-foreground</code>.</li>
          <li><strong>Lista</strong>: miniatura (imagens) ou ícone, nome, tamanho, estado e ações.</li>
        </ol>
      </section>
      <section>
        <h2>Cores dos estados</h2>
        <table>
          <thead><tr><th>Estado</th><th>Visual</th><th>Token</th></tr></thead>
          <tbody>
            <tr><td>Aguardando</td><td>Só nome e tamanho</td><td><code>muted-foreground</code></td></tr>
            <tr><td>Enviando</td><td>Barra de progresso</td><td><code>primary</code> sobre <code>muted</code></td></tr>
            <tr><td>Enviado</td><td>Ícone de confirmação + “Enviado”</td><td><code>success</code></td></tr>
            <tr><td>Erro</td><td>Borda do item + ícone + mensagem</td><td><code>destructive</code></td></tr>
          </tbody>
        </table>
      </section>
    </template>

    <template #codigo>
      <section>
        <h2>Instalação</h2>
        <CodeBlock codigo="npx shadcn-vue@2.9.0 add $DS/r/sted-file-upload.json" />
      </section>
      <section>
        <h2>Uso básico</h2>
        <CodeBlock :codigo="codigoBasico" titulo="Formulário.vue" />
      </section>
      <section>
        <h2>Enviando para a API</h2>
        <CodeBlock :codigo="codigoEnvio" />
      </section>
      <section>
        <h2>Propriedades e eventos</h2>
        <table>
          <thead><tr><th>Nome</th><th>Tipo</th><th>Descrição</th></tr></thead>
          <tbody>
            <tr><td><code>v-model</code></td><td><code>ArquivoEnvio[]</code></td><td>Arquivos escolhidos: <code>{ id, file, status, progresso?, erro? }</code></td></tr>
            <tr><td><code>accept</code></td><td><code>string</code></td><td>Tipos aceitos: <code>'.pdf,image/*'</code></td></tr>
            <tr><td><code>multiple</code></td><td><code>boolean</code></td><td>Vários arquivos (padrão: um só)</td></tr>
            <tr><td><code>max-mb</code></td><td><code>number</code></td><td>Tamanho máximo de cada arquivo, em MB</td></tr>
            <tr><td><code>max-arquivos</code></td><td><code>number</code></td><td>Quantidade máxima (com <code>multiple</code>)</td></tr>
            <tr><td><code>dica</code></td><td><code>string</code></td><td>Troca o texto automático da área</td></tr>
            <tr><td><code>disabled</code></td><td><code>boolean</code></td><td>Desabilita a área e a remoção</td></tr>
            <tr><td><code>@recusados</code></td><td><code>ArquivoRecusado[]</code></td><td>Arquivos recusados e o motivo (<code>tipo</code>, <code>tamanho</code>, <code>quantidade</code>)</td></tr>
            <tr><td><code>@remover</code></td><td><code>ArquivoEnvio</code></td><td>Arquivo removido da lista (ex.: apagar no servidor se já enviado)</td></tr>
            <tr><td><code>@tentar-novamente</code></td><td><code>ArquivoEnvio</code></td><td>Clique em Tentar de novo de um arquivo com erro</td></tr>
          </tbody>
        </table>
      </section>
    </template>

    <template #acessibilidade>
      <section>
        <h2>O que o componente já faz</h2>
        <ul class="lista">
          <li>Usa um <code>&lt;input type="file"&gt;</code> de verdade, oculto só visualmente: recebe foco, tem o nome do rótulo e abre a janela de escolha com <kbd>Enter</kbd> ou <kbd>Espaço</kbd>.</li>
          <li>O foco no campo aparece na área inteira (anel de foco).</li>
          <li>A dica de tipos e tamanho está ligada ao campo (<code>aria-describedby</code>).</li>
          <li>Recusas são anunciadas na hora (<code>role="alert"</code>).</li>
          <li>Barra de progresso com <code>role="progressbar"</code> e o nome do arquivo; botões de remover e tentar de novo dizem de qual arquivo são.</li>
          <li>Estado nunca só por cor: sempre ícone + texto.</li>
        </ul>
      </section>
      <section>
        <h2>O que a tela precisa fazer</h2>
        <ul class="lista">
          <li>Dar um rótulo com <code>FieldLabel for</code> igual ao <code>id</code> do componente.</li>
          <li>Arrastar e soltar não é a única forma: o botão e o teclado fazem o mesmo. Não remova o botão.</li>
          <li>Se o envio for obrigatório, diga no rótulo (<code>FieldLabel required</code>) e valide ao salvar.</li>
        </ul>
      </section>
    </template>
  </ComponentDoc>
</template>
