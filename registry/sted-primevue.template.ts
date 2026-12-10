// STED: ponte PrimeVue 4 → cores STED (design system STED, v{{VERSION}}).
// Arquivo GERADO a partir de tokens/tokens.json: não edite à mão, baixe de novo quando o DS mudar.
//
// Para sistemas que ainda usam PrimeVue: os componentes continuam os mesmos, mas ganham a cor da marca,
// a cor de erro, os cinzas de texto e borda e o anel de foco da STED. A migração para shadcn-vue
// pode então ser feita tela a tela, sem duas identidades visuais convivendo.
//
// Uso (main.ts):
//   import PrimeVue from 'primevue/config'
//   import { StedPreset } from './sted-primevue'
//   app.use(PrimeVue, { theme: { preset: StedPreset, options: { darkModeSelector: '.dark' } } })
// E no CSS global: @import './sted-fonts.css'; body { font-family: var(--sted-font-sans); }
import { definePreset } from '@primeuix/themes'
import Aura from '@primeuix/themes/aura'
// Projetos com o pacote antigo: troque as duas linhas acima por
//   import { definePreset } from '@primevue/themes'
//   import Aura from '@primevue/themes/aura'

const vinho = {{VINHO_SCALE}}

const primary = {
  color: '{{primary}}',
  contrastColor: '{{primary-foreground}}',
  hoverColor: vinho[700],
  activeColor: vinho[800],
}

const formField = {
  borderColor: '{{input}}',
  hoverBorderColor: '{{muted-foreground}}',
  focusBorderColor: '{{ring}}',
  invalidBorderColor: '{{destructive}}',
  invalidPlaceholderColor: '{{destructive}}',
  color: '{{foreground}}',
  placeholderColor: '{{muted-foreground}}',
  floatLabelColor: '{{muted-foreground}}',
  floatLabelFocusColor: '{{primary}}',
  floatLabelInvalidColor: '{{destructive}}',
}

const text = {
  color: '{{foreground}}',
  hoverColor: '{{foreground}}',
  mutedColor: '{{muted-foreground}}',
  hoverMutedColor: '{{foreground}}',
}

const highlight = {
  background: '{{accent}}',
  focusBackground: vinho[100],
  color: '{{accent-foreground}}',
  focusColor: '{{accent-foreground}}',
}

export const StedPreset = definePreset(Aura, {
  primitive: {
    // erro da STED (#C62828) no lugar do vermelho do Aura: Message, Toast e Tag "danger" usam esta escala
    red: {{VERMELHO_SCALE}},
  },
  semantic: {
    primary: { ...vinho, ...primary },
    focusRing: { width: '2px', style: 'solid', color: '{{ring}}', offset: '2px' },
    formField,
    text,
    highlight,
    content: { borderColor: '{{border}}' },
    // presets do @primeuix/themes 1.x e do @primevue/themes definem as cores dentro de colorScheme
    colorScheme: {
      light: { primary, formField, text, highlight },
    },
  },
})

export default StedPreset
