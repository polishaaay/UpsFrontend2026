<script setup lang="ts">
import { ref, onMounted, onActivated, computed } from 'vue';
import { useRouter } from 'vue-router';
import GroupCard from "@/components/GroupCard.vue";
import AppIcon from "@/components/ui/AppIcon.vue";

interface Group {
  id: string;
  title: string;
  students: string;
  backgroundImage: string;
  overlayImage: string;
  points?: number;
  description?: string;
  tasks?: Array<{
    id: number;
    name: string;
    startDate: string;
    endDate: string;
    level: string;
    done: boolean;
  }>;
  studentsList?: Array<{
    id: number;
    name: string;
    class: string;
    points: number;
  }>;
}

const groups = ref<Group[]>([]);
const router = useRouter();

const sortedGroups = computed(() => {
  return [...groups.value].sort((a, b) => (b.points || 0) - (a.points || 0));
});

const groupsWithTotalPoints = computed(() => {
  return groups.value.map(group => {
    const participantsTotal = group.studentsList?.reduce((total, student) => total + student.points, 0) || 0;
    const participantsCount = group.studentsList?.length || 0;
    
    return {
      ...group,
      totalPoints: participantsTotal,
      participantsCount: participantsCount
    };
  }).sort((a, b) => (b.totalPoints || 0) - (a.totalPoints || 0));
});

const totalStats = computed(() => {
  const totalParticipants = groupsWithTotalPoints.value.reduce((total, group) => total + (group.participantsCount || 0), 0);
  const totalPoints = groupsWithTotalPoints.value.reduce((total, group) => total + (group.totalPoints || 0), 0);
  
  return {
    totalParticipants,
    totalPoints
  };
});

const handleGroupClick = (groupId: string) => {
  router.push({ name: 'group-info', params: { groupId } });
};

const handleAddGroupClick = () => {
  router.push({ name: 'new-group' });
};

const loadGroupsFromStorage = () => {
  try {
    const storedGroups = localStorage.getItem('groups');
    if (storedGroups) {
      groups.value = JSON.parse(storedGroups);
    } else {
      groups.value = [
        {
          id: '1',
          title: 'Гринфолд',
          students: '200',
          backgroundImage: '/src/assets/oragebackground.png',
          overlayImage: 'award',
          points: 2450,
          description: 'Среди наших учеников царит дух смелости и отваги. Мы приветствуем инициативу и поощряем самых ярких и активных',
          tasks: [
            { id: 1, name: 'Организация школьного спектакля', startDate: '2025-04-12', endDate: '2025-04-26', level: 'Школьный уровень', done: false },
            { id: 2, name: 'Разработка научного проекта', startDate: '2025-05-01', endDate: '2025-05-15', level: 'Городской уровень', done: true },
            { id: 3, name: 'Подготовка к олимпиаде', startDate: '2025-06-01', endDate: '2025-06-20', level: 'Региональный уровень', done: false },
          ],
          studentsList: [
            { id: 1, name: 'Гришенкин Александр Олегович', class: '11.2', points: 215 },
            { id: 2, name: 'Харитонова Ксения Андреевна', class: '10.2', points: 200 },
            { id: 3, name: 'Михальчук Олеся Алексеевна', class: '8.1', points: 190 },
            { id: 4, name: 'Андреев Николай Александрович', class: '10.2', points: 160 },
            { id: 5, name: 'Михальчук Игорь Алексеевич', class: '11.2', points: 130 },
          ]
        },
        {
          id: '2',
          title: 'Слизерин',
          students: '120',
          backgroundImage: '/src/assets/bluebackground.png',
          overlayImage: 'note',
          points: 2180,
          description: 'Среди наших учеников царит дух смелости и отваги. Мы приветствуем инициативу и поощряем самых ярких и активных',
          tasks: [
            { id: 1, name: 'Лабораторная работа по механике', startDate: '2025-04-15', endDate: '2025-04-30', level: 'Школьный уровень', done: true },
            { id: 2, name: 'Проект по электричеству', startDate: '2025-05-10', endDate: '2025-05-25', level: 'Городской уровень', done: false },
          ],
          studentsList: [
            { id: 1, name: 'Петров Иван Сергеевич', class: '10.1', points: 180 },
            { id: 2, name: 'Сидорова Анна Петровна', class: '11.1', points: 175 },
            { id: 3, name: 'Козлов Дмитрий Александрович', class: '10.1', points: 165 },
          ]
        },
        {
          id: '3',
          title: 'Когтевран',
          students: '180',
          backgroundImage: '/src/assets/greenbackground.png',
          overlayImage: 'calculator',
          points: 1920,
          description: 'Среди наших учеников царит дух смелости и отваги. Мы приветствуем инициативу и поощряем самых ярких и активных',
          tasks: [
            { id: 1, name: 'Создание веб-сайта', startDate: '2025-04-20', endDate: '2025-05-05', level: 'Школьный уровень', done: false },
            { id: 2, name: 'Разработка мобильного приложения', startDate: '2025-05-15', endDate: '2025-06-01', level: 'Региональный уровень', done: false },
          ],
          studentsList: [
            { id: 1, name: 'Иванов Алексей Михайлович', class: '11.3', points: 195 },
            { id: 2, name: 'Смирнова Елена Дмитриевна', class: '10.3', points: 185 },
            { id: 3, name: 'Волков Максим Игоревич', class: '11.3', points: 170 },
            { id: 4, name: 'Новикова София Андреевна', class: '10.3', points: 155 },
          ]
        }
      ];
      localStorage.setItem('groups', JSON.stringify(groups.value));
    }
  } catch (error) {
    console.error('Error loading groups from localStorage:', error);
    groups.value = [
      {
        id: '1',
        title: 'Гринфолд',
        students: '200',
        backgroundImage: '/src/assets/oragebackground.png',
        overlayImage: 'award',
        points: 2450
      }
    ];
  }
};

const refreshGroups = () => {
  loadGroupsFromStorage();
};

onMounted(() => {
  loadGroupsFromStorage();
});

onActivated(() => {
  loadGroupsFromStorage();
});

defineExpose({
  refreshGroups
});
</script>

<template>
  <div class="groupview">
    <div class="group-title">Группы</div>
    <div class="group-cards">
      <GroupCard 
        v-for="group in groups"
        :key="group.id"
        :background-image="group.backgroundImage"
        :overlay-image="group.overlayImage"
        :title="group.title"
        :students="group.students"
        @click="handleGroupClick(group.id)"
      />
      <div class="add-group-card" @click="handleAddGroupClick">
        <div class="add-group-content">
          <div class="add-icon">+</div>
          <div class="add-text">Добавить группу</div>
        </div>
      </div>
   </div>
   <div class="rating-title">Рейтинг</div>

       <div class="rating-table">
         <div class="table-header">
           <div class="header-place">Место</div>
           <div class="header-group">Группа</div>
           <div class="header-participants">Участники</div>
           <div class="header-points">Баллы участников</div>
         </div>
         <div 
           v-for="(group, index) in groupsWithTotalPoints" 
           :key="group.id"
           class="table-row"
         >
           <div class="row-place">{{ index + 1 }}</div>
           <div class="row-group">{{ group.title }}</div>
           <div class="row-participants">{{ group.participantsCount || 0 }}</div>
           <div class="row-points">
             <span>{{ group.totalPoints?.toLocaleString() || '0' }}</span>
             <AppIcon name="flash" class="flash-icon" />
           </div>
         </div>
       </div>
   
    </div>
    
</template>

<style scoped>
.rating-title {
  margin-top: 40px;
  width: 171px;
  height: 30px;
  left: 296px;
  opacity: 1;
  font-family: Arial;
  font-weight: 400;
  font-style: normal;
  font-size: 26px;
  line-height: 100%;
  letter-spacing: 1%;
  vertical-align: middle;
}

.rating-summary {
  display: flex;
  gap: 32px;
  margin-top: 16px;
  margin-bottom: 16px;
  padding: 16px 20px;
  background: #F8F9FA;
  border-radius: 8px;
  border: 1px solid #E1E5E9;
  max-width: 900px;
}

.summary-item {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.summary-label {
  font-family: Arial;
  font-weight: 400;
  font-size: 14px;
  color: #6C757D;
  line-height: 1.2;
}

.summary-value {
  font-family: Arial;
  font-weight: 600;
  font-size: 18px;
  color: #007C81;
  line-height: 1.2;
}
.groupview {
  margin-top: 32px;
  margin-left: 40px;
}
.group-cards {
  padding-top: 24px;
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 24px;
  max-width: 900px;
}
.group-title {
  font-family: Arial;
  font-weight: 700;
  font-style: normal;
  font-size: 26px;
  line-height: 100%;
  letter-spacing: 1%;
  vertical-align: middle;
  color: #000000;
}

.add-group-card {
  width: 417px;
  height: 200px;
  border: 2px dashed #007C81;
  border-radius: 12px;

  cursor: pointer;
  transition: all 0.2s ease;
  display: flex;
  align-items: center;
  justify-content: center;
}

.add-group-content {
  text-align: center;
}

.add-icon {
  font-size: 48px;
  color: #007C81;
  margin-bottom: 8px;
  font-weight: 300;
}

.add-text {
  font-size: 16px;
  color: #007C81;
  font-weight: 500;
}

.rating-table {
  margin-top: 24px;
  background: #FFFFFF;
  border-radius: 12px;
  border: 1px solid #E1E5E9;
  overflow: hidden;
  max-width: 900px;
}

.table-header {
  display: grid;
  grid-template-columns: 0.5fr 2fr 1fr 1.5fr;
  background: #F8F9FA;
  border-bottom: 1px solid #E1E5E9;
  font-weight: 600;
  color: #495057;
}

.table-row {
  display: grid;
  grid-template-columns: 0.5fr 2fr 1fr 1.5fr;
  border-bottom: 1px solid #F1F3F4;
  transition: background-color 0.2s ease;
}

.table-row:hover {
  background: #F8F9FA;
}

.table-row:last-child {
  border-bottom: none;
}

.header-place,
.header-group,
.header-participants,
.header-points,
.row-place,
.row-group,
.row-participants,
.row-points {
  padding: 16px 20px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.row-place {
  color: #EE7527;
}

.table-row:nth-child(2) .row-place,
.table-row:nth-child(3) .row-place,
.table-row:nth-child(4) .row-place {
  color: #EE7527;
}

.header-place {
  font-weight: 600;
  color: #000000E0;
  justify-content: center;
}

.row-place {
  font-weight: 600;
  color: #007C81;
  justify-content: center;
}

.header-group,
.row-group {
  font-weight: 500;
  color: #212529;
}

.header-participants,
.row-participants {
  font-weight: 500;
  color: #495057;
}

.header-points,
.row-points {
  font-weight: 600;
  color: #495057;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
}

.flash-icon {
  width: 16px;
  height: 16px;
}

.table-header .header-place,
.table-header .header-group,
.table-header .header-participants,
.table-header .header-points {
  font-size: 14px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.table-row .row-place,
.table-row .row-group,
.table-row .row-participants,
.table-row .row-points {
  font-size: 16px;
}
</style>
