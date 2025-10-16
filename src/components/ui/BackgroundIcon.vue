<template>
  <component :is="iconComponent" v-bind="$attrs" />
</template>

<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  name: string
}

const props = defineProps<Props>()

const iconComponent = computed(() => {
  const icons: Record<string, unknown> = {
    'award': AwardIcon,
    'calculator': CalculatorIcon,
    'note': NoteIcon
  }
  
  return icons[props.name] || null
})

// Импортируем компоненты фоновых иконок
import AwardIcon from './AwardIcon.vue'
import CalculatorIcon from './CalculatorIcon.vue'
import NoteIcon from './NoteIcon.vue'
</script>
