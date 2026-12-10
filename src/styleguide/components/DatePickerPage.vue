<script setup lang="ts">
import { computed, ref } from 'vue'
import { Field, FieldDescription, FieldLabel, FieldMessage } from '@/components/ui/field'
import { DatePicker } from '@/components/sted/date-picker'
import ComponentDoc from '../doc/ComponentDoc.vue'
import CodeBlock from '../doc/CodeBlock.vue'
import DoDont from '../doc/DoDont.vue'

const hoje = new Date().toISOString().slice(0, 10)
const nascimento = ref<string>()
const inicio = ref<string>('2026-03-02')
const fim = ref<string>()
const fimInvalido = computed(() => Boolean(inicio.value && fim.value && fim.value < inicio.value))
const formatar = (iso?: string) => (iso ? iso.split('-').reverse().join('/') : 'nenhuma')

const codigoBasico = `<script setup lang="ts">
import { ref } from 'vue'
import { Field, FieldLabel } from '@/components/ui/field'
import { DatePicker } from '@/components/sted/date-picker'

const nascimento = ref<string>()   // 'AAAA-MM-DD', pronto para a API
<\/script>

<template>
  <Field>
    <FieldLabel id="nasc-rotulo" for="nasc">Data de nascimento</FieldLabel>
    <DatePicker id="nasc" v-model="nascimento" aria-labelledby="nasc-rotulo" max="${hoje}" />
  </Field>
</template>`

const codigoPeriodo = `<!-- Período: dois DatePicker, o fim com min = início -->
<DatePicker id="inicio" v-model="inicio" aria-labelledby="inicio-rotulo" />
<DatePicker
  id="fim" v-model="fim" aria-labelledby="fim-rotulo" :min="inicio"
  :aria-invalid="fimAntesDoInicio || undefined" aria-describedby="fim-msg"
/>
<FieldMessage v-if="fimAntesDoInicio" id="fim-msg" variant="error">O fim deve ser depois do início</FieldMessage>`
</script>

<template>
  <ComponentDoc
    titulo="Seletor de data"
    grupo="Formulários"
    status="novo"
    primevue="DatePicker (Calendar)"
    descricao="Campo de data no formato brasileiro: digite dia, mês e ano ou escolha no calendário."
  >
    <template #exemplo>
      <div class="grid gap-8 md:grid-cols-3">
        <Field>
          <FieldLabel id="demo-nasc-rotulo" for="demo-nasc">Data de nascimento</FieldLabel>
          <DatePicker id="demo-nasc" v-model="nascimento" aria-labelledby="demo-nasc-rotulo" :max="hoje" aria-describedby="demo-nasc-d" />
          <FieldDescription id="demo-nasc-d">Valor: {{ formatar(nascimento) }}</FieldDescription>
        </Field>
        <Field>
          <FieldLabel id="demo-ini-rotulo" for="demo-ini">Início do período</FieldLabel>
          <DatePicker id="demo-ini" v-model="inicio" aria-labelledby="demo-ini-rotulo" />
        </Field>
        <Field :data-invalid="fimInvalido || undefined">
          <FieldLabel id="demo-fim-rotulo" for="demo-fim">Fim do período</FieldLabel>
          <DatePicker
            id="demo-fim"
            v-model="fim"
            aria-labelledby="demo-fim-rotulo"
            :aria-invalid="fimInvalido || undefined"
            aria-describedby="demo-fim-m"
          />
          <FieldMessage v-if="fimInvalido" id="demo-fim-m" variant="error">O fim deve ser depois do início</FieldMessage>
          <FieldDescription v-else id="demo-fim-m">Depois do início.</FieldDescription>
        </Field>
      </div>
    </template>

    <template #uso>
      <section>
        <h2>Quando usar</h2>
        <ul class="lista">
          <li>Qualquer data exata: nascimento, prazo, início e fim de período, data de um evento.</li>
          <li>Período: dois seletores (início e fim), com o fim limitado pelo início (<code>:min</code>).</li>
        </ul>
        <h3>Quando não usar</h3>
        <ul class="lista">
          <li>Só mês e ano ou só ano: use um Select.</li>
          <li>Hora: ainda não há seletor de hora no DS (peça pela Governança).</li>
        </ul>
      </section>
      <section>
        <h2>Comportamento</h2>
        <ul class="lista">
          <li>Digitação direta: cada parte (dia, mês, ano) aceita números e as setas ↑ ↓; o cursor avança sozinho.</li>
          <li>O calendário abre pelo botão do campo e permite trocar mês e ano pelos seletores do topo.</li>
          <li>Datas fora de <code>min</code>/<code>max</code> aparecem desabilitadas no calendário e marcam o campo como inválido.</li>
          <li>O botão × limpa a data (desligue com <code>:limpavel="false"</code> em campos obrigatórios).</li>
        </ul>
      </section>
      <section>
        <h2>Boas práticas</h2>
        <DoDont
          :faca="[
            'Limite com min e max quando a regra existe (nascimento não pode ser no futuro).',
            'Valide período (fim depois do início) e explique o erro embaixo do campo.',
            'Guarde e envie no formato ISO (AAAA-MM-DD), que é o valor do v-model.',
          ]"
          :evite="[
            'Usar um Input de texto com máscara para datas.',
            'Obrigar o calendário para datas distantes (nascimento): a digitação é mais rápida.',
            'Mostrar a data em formato americano (MM/DD).',
          ]"
        />
      </section>
    </template>

    <template #estilo>
      <section>
        <h2>Anatomia</h2>
        <ol class="lista" style="list-style: decimal">
          <li><strong>Campo</strong> com a mesma altura, borda e foco do Input (<code>border-input</code>, <code>ring</code>).</li>
          <li><strong>Partes</strong> dd/mm/aaaa: a parte em edição fica em <code>bg-primary</code>; vazias em <code>muted-foreground</code>.</li>
          <li><strong>Botões</strong> limpar (×) e calendário, discretos (<code>variant="ghost"</code>).</li>
          <li><strong>Calendário</strong> em popover: dia escolhido em <code>primary</code>, hoje destacado em <code>accent</code>.</li>
        </ol>
        <p>Validação igual à do Input: <code>aria-invalid</code> para erro, <code>data-validation="success|warning"</code> para os demais.</p>
      </section>
    </template>

    <template #codigo>
      <section>
        <h2>Instalação</h2>
        <CodeBlock codigo="npx shadcn-vue@2.9.0 add $DS/r/sted-date-picker.json" />
      </section>
      <section>
        <h2>Uso básico</h2>
        <CodeBlock :codigo="codigoBasico" titulo="Formulário.vue" />
      </section>
      <section>
        <h2>Período</h2>
        <CodeBlock :codigo="codigoPeriodo" />
      </section>
      <section>
        <h2>Propriedades</h2>
        <table>
          <thead><tr><th>Nome</th><th>Tipo</th><th>Descrição</th></tr></thead>
          <tbody>
            <tr><td><code>v-model</code></td><td><code>string | undefined</code></td><td>Data em ISO: <code>'2026-03-02'</code></td></tr>
            <tr><td><code>min</code>, <code>max</code></td><td><code>string</code></td><td>Limites, em ISO</td></tr>
            <tr><td><code>limpavel</code></td><td><code>boolean</code></td><td>Mostra o botão limpar (padrão: sim)</td></tr>
            <tr><td><code>disabled</code></td><td><code>boolean</code></td><td>Desabilita o campo e o calendário</td></tr>
            <tr><td><code>aria-labelledby</code></td><td><code>string</code></td><td>Id do rótulo (obrigatório, ver Acessibilidade)</td></tr>
          </tbody>
        </table>
      </section>
    </template>

    <template #acessibilidade>
      <section>
        <h2>O que o componente já faz</h2>
        <ul class="lista">
          <li>Cada parte da data é um campo numérico com nome (dia, mês, ano) e aceita as setas <kbd>↑</kbd> <kbd>↓</kbd>.</li>
          <li>O calendário segue o padrão de grade: setas movem os dias, <kbd>Page Up</kbd>/<kbd>Page Down</kbd> trocam o mês, <kbd>Enter</kbd> escolhe, <kbd>Esc</kbd> fecha e o foco volta ao campo.</li>
          <li>Os botões têm nome: “Abrir calendário”, “Limpar data”.</li>
        </ul>
      </section>
      <section>
        <h2>O que a tela precisa fazer</h2>
        <ul class="lista">
          <li>
            Ligar o rótulo com <code>aria-labelledby</code>: o campo é um grupo de partes, não um único
            <code>&lt;input&gt;</code>, então <code>for</code> sozinho não basta.
          </li>
          <li>Explicar limites e erros em texto (<code>FieldMessage</code>), não só pela borda.</li>
        </ul>
      </section>
    </template>
  </ComponentDoc>
</template>
