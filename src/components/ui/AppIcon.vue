<template>
  <component :is="iconComponent" :class="iconClass" :style="iconStyle" v-bind="$attrs" />
</template>

<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  name: string
  size?: number | string
  color?: string
}

const props = withDefaults(defineProps<Props>(), {
  size: 16,
  color: '#222222'
})

const iconClass = computed(() => '')
const iconStyle = computed(() => ({
  width: typeof props.size === 'number' ? `${props.size}px` : props.size,
  height: typeof props.size === 'number' ? `${props.size}px` : props.size,
  color: props.color
}))

const iconComponent = computed(() => {
  const icons: Record<string, unknown> = {
    'add-user': AddUserIcon,
      'award': AwardIcon,
    'calendar': CalendarIcon,
    'calculator': CalculatorIcon,
    'chevron': ChevronIcon,
    'delete': DeleteIcon,
    'edit': EditIcon,
    'flash': FlashIcon,
    'note': NoteIcon,
    'notification': NotificationIcon,
    'plus': PlusIcon,
    'plus-student': PlusStudentIcon,
    'search': SearchIcon,
    'star': StarIcon,
    'teacher': TeacherIcon
  }
  
  return icons[props.name] || null
})

// Импортируем все иконки
import AddUserIcon from './AddUserIcon.vue'
import AwardIcon from './AwardIcon.vue'
import CalendarIcon from './CalendarIcon.vue'
import CalculatorIcon from './CalculatorIcon.vue'
import ChevronIcon from './ChevronIcon.vue'
import DeleteIcon from './DeleteIcon.vue'
import EditIcon from './EditIcon.vue'
import FlashIcon from './FlashIcon.vue'
import NoteIcon from './NoteIcon.vue'
import NotificationIcon from './NotificationIcon.vue'
import PlusIcon from './PlusIcon.vue'
import PlusStudentIcon from './PlusStudentIcon.vue'
import SearchIcon from './SearchIcon.vue'
import StarIcon from './StarIcon.vue'
import TeacherIcon from './TeacherIcon.vue'
</script>
