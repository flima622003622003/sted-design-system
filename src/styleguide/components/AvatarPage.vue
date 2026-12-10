<script setup lang="ts">
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import ComponentDoc from '../doc/ComponentDoc.vue'
import CodeBlock from '../doc/CodeBlock.vue'
import DoDont from '../doc/DoDont.vue'

const pessoas = [
  { nome: 'Ana Beatriz Costa', papel: 'Coordenadora' },
  { nome: 'João Pedro Lima', papel: 'Tutor' },
  { nome: 'Maria Souza', papel: 'Aluna' },
]
const iniciais = (n: string) => n.split(' ').filter(Boolean).map((p) => p[0]).filter((_, i, a) => i === 0 || i === a.length - 1).join('').toUpperCase()

const codigo = `<script setup lang="ts">
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
<\/script>

<template>
  <!-- foto, com iniciais enquanto carrega ou se falhar -->
  <Avatar>
    <AvatarImage :src="usuario.foto" alt="" />
    <AvatarFallback>{{ iniciais(usuario.nome) }}</AvatarFallback>
  </Avatar>
  <span>{{ usuario.nome }}</span>
</template>`
</script>

<template>
  <ComponentDoc
    titulo="Avatar"
    grupo="Dados e mensagens"
    status="estavel"
    primevue="Avatar"
    descricao="Foto ou iniciais de uma pessoa, ao lado do nome. No DS aparece no menu do usuário da barra lateral."
  >
    <template #exemplo>
      <ul class="flex flex-col gap-4">
        <li v-for="p in pessoas" :key="p.nome" class="flex items-center gap-3">
          <Avatar><AvatarFallback>{{ iniciais(p.nome) }}</AvatarFallback></Avatar>
          <div class="flex flex-col">
            <span class="text-sm font-medium">{{ p.nome }}</span>
            <span class="text-xs text-muted-foreground">{{ p.papel }}</span>
          </div>
        </li>
      </ul>
    </template>

    <template #uso>
      <section>
        <h2>Quando usar</h2>
        <ul class="lista"><li>Identificar pessoas em listas, comentários, menu do usuário.</li></ul>
      </section>
      <section>
        <h2>Boas práticas</h2>
        <DoDont
          :faca="['Sempre com o nome escrito ao lado.', 'Iniciais do primeiro e do último nome.']"
          :evite="['Avatar sozinho como única identificação.', 'Cores diferentes por pessoa (parecem significar algo).']"
        />
      </section>
    </template>

    <template #estilo>
      <section>
        <h2>Visual</h2>
        <p>Círculo de 32 px (<code>size-8</code>; mude com <code>class</code>). Iniciais em <code>muted</code> com texto <code>foreground</code>, duas letras no máximo.</p>
      </section>
    </template>

    <template #codigo>
      <section>
        <h2>Instalação</h2>
        <CodeBlock codigo="npx shadcn-vue@2.9.0 add $DS/r/sted-avatar.json" />
      </section>
      <section>
        <h2>Uso</h2>
        <CodeBlock :codigo="codigo" />
      </section>
    </template>

    <template #acessibilidade>
      <section>
        <h2>O que a tela precisa fazer</h2>
        <ul class="lista">
          <li>Com o nome escrito ao lado, a foto é decoração: <code>alt=""</code>.</li>
          <li>Sem o nome ao lado (raro), <code>alt</code> com o nome da pessoa.</li>
        </ul>
      </section>
    </template>
  </ComponentDoc>
</template>
