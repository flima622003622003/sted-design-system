<script setup lang="ts">
// Modelo "tela de detalhe": resumo no topo, dados em "rótulo: valor", vínculos e histórico.
import { computed, ref } from 'vue'
import { useRoute } from 'vue-router'
import { ArrowLeft, Mail, Pencil, UserX } from '@lucide/vue'
import { toast } from 'vue-sonner'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyTitle } from '@/components/ui/empty'
import { DataList, DataListItem } from '@/components/sted/data-list'
import { PageHeader } from '@/components/sted/layout'
import { Timeline, type EventoTimeline } from '@/components/sted/timeline'
import { base } from '../adminNav'
import { type Usuario, usuarios } from './data'
import UsuarioFormDialog from './UsuarioFormDialog.vue'

const route = useRoute()
const usuario = computed(() => usuarios.value.find((u) => u.id === Number(route.params.id)))

// dados fictícios derivados do id, só para o exemplo
const matricula = computed(() => `2023${String(usuario.value?.id ?? 0).padStart(5, '0')}`)
const ativo = computed(() => (usuario.value?.id ?? 0) % 7 !== 0)
const iniciais = computed(() => usuario.value?.nome.split(' ').map((p) => p[0]).slice(0, 2).join('') ?? '')

const historico = computed<EventoTimeline[]>(() => [
  { titulo: 'Conta criada', data: '2023-02-13T09:12', autor: 'Importação do SIGAA' },
  { titulo: `Perfil definido como ${usuario.value?.perfil}`, data: '2023-02-13T09:12', autor: 'Sistema' },
  { titulo: 'Vínculo com o curso confirmado', data: '2023-03-01T14:40', autor: 'Coordenação do curso', descricao: usuario.value?.curso },
  { titulo: 'Renovação do vínculo em análise', data: '2026-11-28T10:05', autor: 'Secretaria acadêmica', estado: 'atual' },
  { titulo: 'Renovação concluída', estado: 'pendente' },
])

const editando = ref(false)
function salvo(u: Usuario) {
  usuarios.value = usuarios.value.map((x) => (x.id === u.id ? u : x))
  toast.success('Usuário atualizado', { description: u.nome })
}
</script>

<template>
  <template v-if="usuario">
    <PageHeader :title="usuario.nome" :description="`${usuario.perfil} · ${usuario.curso}`">
      <template #actions>
        <Button variant="outline" @click="toast.info('Desativar (exemplo)')"><UserX /> Desativar</Button>
        <Button @click="editando = true"><Pencil /> Editar</Button>
      </template>
    </PageHeader>

    <div class="grid gap-6 lg:grid-cols-3">
      <div class="flex flex-col gap-6 lg:col-span-2">
        <Card>
          <CardHeader class="flex flex-row items-center gap-4">
            <Avatar class="size-12"><AvatarFallback class="text-base">{{ iniciais }}</AvatarFallback></Avatar>
            <div class="flex min-w-0 flex-col gap-1">
              <CardTitle as="h2">Dados pessoais</CardTitle>
              <div class="flex flex-wrap items-center gap-2">
                <Badge :variant="ativo ? 'success' : 'secondary'">{{ ativo ? 'Ativo' : 'Inativo' }}</Badge>
                <Badge variant="outline">{{ usuario.perfil }}</Badge>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <DataList :colunas="2">
              <DataListItem rotulo="Nome completo" :valor="usuario.nome" />
              <DataListItem rotulo="Matrícula">
                <span class="tabular-nums">{{ matricula }}</span>
              </DataListItem>
              <DataListItem rotulo="E-mail institucional">
                <a :href="`mailto:${usuario.email}`" class="inline-flex items-center gap-1 text-primary underline-offset-4 hover:underline">
                  <Mail class="size-3.5" aria-hidden="true" />{{ usuario.email }}
                </a>
              </DataListItem>
              <DataListItem rotulo="Telefone" />
              <DataListItem rotulo="Data de ingresso" valor="01/03/2023" />
              <DataListItem rotulo="Nome social" vazio="Não usa" />
            </DataList>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle as="h2">Vínculo</CardTitle></CardHeader>
          <CardContent>
            <DataList disposicao="lado">
              <DataListItem rotulo="Curso" :valor="usuario.curso" />
              <DataListItem rotulo="Perfil no sistema" :valor="usuario.perfil" />
              <DataListItem rotulo="Unidade" valor="Centro de Ciências Exatas e Tecnologia" />
              <DataListItem rotulo="Polo" valor="São Luís (sede)" />
            </DataList>
          </CardContent>
        </Card>
      </div>

      <Card class="self-start">
        <CardHeader><CardTitle as="h2">Histórico</CardTitle></CardHeader>
        <CardContent>
          <Timeline :eventos="historico" />
        </CardContent>
      </Card>
    </div>

    <UsuarioFormDialog v-model:open="editando" :usuario="usuario" @saved="salvo" />
  </template>

  <Empty v-else class="border">
    <EmptyHeader>
      <EmptyTitle>Usuário não encontrado</EmptyTitle>
      <EmptyDescription>O endereço pode estar errado ou o usuário foi removido.</EmptyDescription>
    </EmptyHeader>
    <EmptyContent>
      <Button variant="outline" as-child>
        <RouterLink :to="`${base}/administracao/usuarios`"><ArrowLeft /> Voltar para Usuários</RouterLink>
      </Button>
    </EmptyContent>
  </Empty>
</template>
