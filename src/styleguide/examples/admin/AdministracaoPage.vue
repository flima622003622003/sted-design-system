<script setup lang="ts">
// Modelo "início com atalhos": áreas de gestão
import type { Component } from 'vue'
import { computed } from 'vue'
import { ArrowRight, BookUser, FileText, GraduationCap, Landmark, Lock, UserCog, UsersRound, UserRoundCheck } from '@lucide/vue'
import { Button } from '@/components/ui/button'
import { Card, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { PageHeader } from '@/components/sted/layout'
import { base } from '../adminNav'
import { templates, usuarios } from './data'

interface Area { titulo: string; descricao: string; icon: Component; contagem: string; to: string }

const areas = computed<Area[]>(() => [
  { titulo: 'Modelos de documento', descricao: 'Gerencie modelos de documento e seus campos', icon: FileText, contagem: `${templates.value.length} modelos`, to: `${base}/administracao/modelos` },
  { titulo: 'Perfis', descricao: 'Crie e edite perfis de usuários com permissões específicas', icon: UserCog, contagem: '5 perfis', to: `${base}/administracao/perfis` },
  { titulo: 'Permissões', descricao: 'Controle de acesso e ações disponíveis no sistema', icon: Lock, contagem: '33 permissões', to: `${base}/administracao/permissoes` },
  { titulo: 'Usuários', descricao: 'Visualize e gerencie os usuários do sistema', icon: UsersRound, contagem: `${usuarios.value.length.toLocaleString('pt-BR')} usuários`, to: `${base}/administracao/usuarios` },
  { titulo: 'Cursos', descricao: 'Gerencie cursos e sincronize com o SIGAA', icon: Landmark, contagem: '12 cursos', to: `${base}/administracao/cursos` },
  { titulo: 'Coordenadores', descricao: 'Gerencie coordenadores e suas vinculações com os cursos', icon: UserRoundCheck, contagem: '2 coordenadores', to: `${base}/administracao/coordenadores` },
  { titulo: 'Professores', descricao: 'Visualize e gerencie professores no sistema', icon: BookUser, contagem: '4.494 professores', to: `${base}/administracao/professores` },
  { titulo: 'Alunos', descricao: 'Visualize e gerencie alunos no sistema', icon: GraduationCap, contagem: '1.390 alunos', to: `${base}/administracao/alunos` },
])
</script>

<template>
  <PageHeader title="Administração" description="Gerencie configurações e permissões do sistema" />

  <ul class="grid gap-4 md:grid-cols-2 xl:grid-cols-3" role="list">
    <li v-for="a in areas" :key="a.titulo" class="flex">
      <Card class="w-full">
        <CardHeader>
          <CardTitle class="flex items-center gap-2">
            <component :is="a.icon" class="size-4 text-primary" aria-hidden="true" />
            <h2>{{ a.titulo }}</h2>
          </CardTitle>
          <CardDescription>{{ a.descricao }}</CardDescription>
        </CardHeader>
        <CardFooter class="mt-auto justify-between">
          <span class="text-sm text-muted-foreground tabular-nums">{{ a.contagem }}</span>
          <Button variant="outline" size="sm" as-child>
            <RouterLink :to="a.to">Gerenciar<span class="sr-only"> {{ a.titulo.toLowerCase() }}</span> <ArrowRight /></RouterLink>
          </Button>
        </CardFooter>
      </Card>
    </li>
  </ul>
</template>
