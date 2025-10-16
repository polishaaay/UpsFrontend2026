  <template>
    <div class="group-card" @click="handleClick">
      <div class="background-image" :style="{ backgroundImage: `url(${backgroundImage})` }"></div>
      <div class="overlay-image">
        <BackgroundIcon :name="overlayIconName" />
      </div>
      <div class="content">
        <div class="title-container">
            <div class="title-image"></div>
            <h3 class="title">{{ title }}</h3>
        </div>


            <div class="students">{{ students }} Учеников</div>
        
        
        
      </div>
    </div>
  </template>
  
  <script setup lang="ts">
  import { computed } from 'vue'
  import BackgroundIcon from './ui/BackgroundIcon.vue'
  
  interface Props {
    backgroundImage: string;
    overlayImage: string;
    title: string;
    students: string;
  }
  
  const props = defineProps<Props>();
  
  const overlayIconName = computed(() => {
    const titleLower = props.title.toLowerCase()
    if (titleLower.includes('гринфолд') || titleLower.includes('greenfold')) return 'award'
    if (titleLower.includes('слизерин') || titleLower.includes('slytherin')) return 'note'
    if (titleLower.includes('когтевран') || titleLower.includes('ravenclaw')) return 'calculator'
    return 'award' // fallback
  })
  
  const emit = defineEmits<{
    click: []
  }>();
  
  const handleClick = () => {
    emit('click');
  };
  </script>
  
  <style scoped>
  .title-image {
    width: 32px;
    height: 32px;
    top: 16px;
    left: 24px;
    border-radius: 4px;
    opacity: 1;
    background: #D3DDF2;
  }
  .title-container {
    gap: 8px;   
    display: flex;
  }
  .group-card {
    position: relative;
    width: 417px;
    height: 200px;
    border-radius: 12px;
    overflow: hidden;
    cursor: pointer;
  }
  
  .background-image {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-size: cover;
    background-position: center;
    background-repeat: no-repeat;
  }
  
  .overlay-image {
    position: absolute;
    top: 0px;
    right: 0px;
    overflow: hidden;
  }
  
  .overlay-image img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  
  .content {
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    height: 50%;
    background: #F5F9FD;
    display: flex;
    flex-direction: column;
    padding: 16px;
    width: 417px;
    border-radius: 16px 16px 0 0;
  }
  
  .title {
    margin: 0;
    font-size: 18px;
    font-weight: 600;
    color: #333;
    line-height: 1.3;
    text-shadow: 0 1px 2px rgba(255, 255, 255, 0.8);
  }

  .students {
    background: #D7EBEE;
    color: #007C81;
    padding: 6px 12px;
    border-radius: 8px;
    font-size: 14px;
    font-weight: 500;
    margin-top: 8px;
    width: fit-content;
  }
  </style>
  