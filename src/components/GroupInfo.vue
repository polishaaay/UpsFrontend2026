<template>
    <div class="group-page">
      <header class="title-page">
        <div class="title-squard"></div>
        <div>{{ groupTitle }}</div>
        <AppIcon name="edit" />
      </header>
  
      <section class="description">
        <p>{{ description }}</p>
      </section>
  
      <section class="tasks">
        <div class="tasks-title">
          Задания группы <AppIcon name="edit" class="edit-icon-tasks" />
        </div>
        <div class="task-list">
          <article
            v-for="task in tasks"
            :key="task.id"
            class="task-card"
          >
            <div class="task-info">
              <div class="task-name">{{ task.name }}</div>
              <div class="task-date">
                <AppIcon name="calendar" />
                <span>{{ formatDate(task.startDate) }} - {{ formatDate(task.endDate) }}</span>
              </div>
              <div class="task-level">
                <AppIcon name="star" />
                <span>{{ task.level }}</span>
              </div>
              <div
                class="task-status"
                :data-done="task.done"
                @click="toggleDone(task)"
              >
                {{ task.done ? 'Выполнено' : 'Не выполнено' }}
              </div>
            </div>
          </article>
        </div>
      </section>
  
      <section class="students">
          <div class="controls">
            <div class="students-title">Рейтинг</div>
            <div class="search-container">
              <AppIcon name="search" class="search-icon"/>
              <input 
                type="text" 
                placeholder="Поиск по ФИО" 
                class="search-input"
                v-model="searchQuery"
              />
            </div>
            <div class="add-student-button" @click="openStudentDialog">Добавить ученика</div>
          </div>
          
          <div class="students-table-container">
            <div class="students-table">
              <div class="table-header">
                <div class="header-cell">Место</div>
                <div class="header-cell">ФИО</div>
                <div class="header-cell">Класс</div>
                <div class="header-cell">Количество баллов</div>
              </div>
              
              <div v-for="(student, index) in rankedStudents" :key="student.id" class="table-row">
                <div class="rank-cell" :class="{ 'top-three': index < 3 }">{{ index + 1 }}</div>
                <div class="name-cell">{{ student.name }}</div>
                <div class="class-cell">{{ student.class }}</div>
                <div class="points-cell">
                  {{ student.points }}
                  <AppIcon name="flash" />
                </div>
              </div>
            </div>
          </div>
      </section>

      <div v-if="showAddStudentModal" class="dialog-overlay" @click="closeStudentDialog">
        <div class="student-dialog-content" @click.stop>
          <div class="student-dialog-header">
            <h3 class="student-dialog-title">Добавить ученика</h3>
            <button @click="closeStudentDialog" class="close-button">×</button>
          </div>
          
          <div v-if="isLoading" class="loading-container">
            <div class="loading-spinner"></div>
            <p class="loading-text">Загрузка учеников...</p>
          </div>
          
          <div v-else class="student-list-container">
            <div class="student-table-header">
              <div class="header-cell">ФИО</div>
              <div class="header-cell">Класс</div>
            </div>
            <div class="student-list">
              <div v-for="student in availableStudents" :key="student.id" class="student-row">
                <div class="student-info">
                  <input 
                    type="checkbox" 
                    :id="'student-' + student.id"
                    v-model="student.selected"
                    @change="toggleStudent(student)"
                    class="student-checkbox"
                  >
                  <label :for="'student-' + student.id" class="student-name">{{ student.name }}</label>
                </div>
                <div class="student-class">{{ student.class }}</div>
              </div>
            </div>
          </div>
          
          <div class="student-dialog-footer">
            <button class="dialog-button dialog-button-confirm" @click="addSelectedStudents">Добавить</button>
            <button class="dialog-button dialog-button-cancel" @click="closeStudentDialog">Отменить</button>
          </div>
        </div>
      </div>
    </div>
  </template>
  
  <script setup lang="ts">
  import { ref, computed, onMounted } from 'vue'
import AppIcon from './ui/AppIcon.vue';

interface Props {
  groupId: string;
}

const props = defineProps<Props>();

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

const groupTitle = ref('Группа «Продвинутый курс по математике»')
const description = ref(
  'Эта группа предназначена для углублённой подготовки к олимпиадам и контрольным. Занятия проходят по плану и с регулярной проверкой заданий.'
)
  
  const tasks = ref([
    { id: 1, name: 'Организация школьного спектакля', startDate: '2025-04-12', endDate: '2025-04-26', level: 'Школьный уровень', done: false },
    { id: 2, name: 'Разработка научного проекта', startDate: '2025-05-01', endDate: '2025-05-15', level: 'Городской уровень', done: true },
    { id: 3, name: 'Подготовка к олимпиаде', startDate: '2025-06-01', endDate: '2025-06-20', level: 'Региональный уровень', done: false },
  ])

const loadGroupData = () => {
  try {
    const storedGroups = localStorage.getItem('groups');
    if (storedGroups) {
      const groups: Group[] = JSON.parse(storedGroups);
      const currentGroup = groups.find(group => group.id === props.groupId);
      
      if (currentGroup) {
        if (currentGroup.title) {
          groupTitle.value = currentGroup.title;
        }
        if (currentGroup.description) {
          description.value = currentGroup.description;
        }
        if (currentGroup.tasks) {
          tasks.value = currentGroup.tasks;
        }
        if (currentGroup.studentsList) {
          students.value = currentGroup.studentsList;
        }
      }
    }
  } catch (error) {
    console.error('Error loading group data from localStorage:', error);
  }
};
  
  function toggleDone(task: { done: boolean }) {
    task.done = !task.done
  }
  
  function formatDate(d: string) {
    try {
      const dt = new Date(d)
      return dt.toLocaleDateString('ru-RU')
    } catch (e) {
      return d
    }
  }

  const students = ref([
    { id: 1, name: 'Гришенкин Александр Олегович', class: '11.2', points: 215 },
    { id: 2, name: 'Харитонова Ксения Андреевна', class: '10.2', points: 200 },
    { id: 3, name: 'Михальчук Олеся Алексеевна', class: '8.1', points: 190 },
    { id: 4, name: 'Андреев Николай Александрович', class: '10.2', points: 160 },
    { id: 5, name: 'Михальчук Игорь Алексеевич', class: '11.2', points: 130 },
    { id: 6, name: 'Харитонов Андрей Романович', class: '10.2', points: 180 },
    { id: 7, name: 'Бондаренко Алексей Игоревич', class: '10.2', points: 170 },
    { id: 8, name: 'Пашкина Лариса Николаевна', class: '10.2', points: 150 },
    { id: 9, name: 'Алексеева Кристина Аркадьевна', class: '10.2', points: 140 },
    { id: 10, name: 'Елизаров Даниил Александрович', class: '10.2', points: 120 },
  ])

  const searchQuery = ref('');

  const showAddStudentModal = ref(false);
  const isLoading = ref(false);
  
  interface AvailableStudent {
    id: number;
    name: string;
    class: string;
    selected: boolean;
    points: number;
  }

  const availableStudents = ref<AvailableStudent[]>([]);
  
  const sampleStudents = [
    { id: 1, name: 'Иванова София Максимовна', class: '11.1', selected: false, points: 245 },
    { id: 2, name: 'Петров Артём Денисович', class: '10.3', selected: false, points: 198 },
    { id: 3, name: 'Сидорова Анастасия Кирилловна', class: '9.2', selected: false, points: 187 },
    { id: 4, name: 'Кузнецов Дмитрий Сергеевич', class: '11.3', selected: false, points: 172 },
    { id: 5, name: 'Васильева Мария Ильинична', class: '10.1', selected: false, points: 156 }
];

  const rankedStudents = computed(() => {
    let filteredStudents = students.value;
    
    if (searchQuery.value.trim()) {
      const query = searchQuery.value.toLowerCase().trim();
      filteredStudents = students.value.filter(student => 
        student.name.toLowerCase().includes(query)
      );
    }
    
    return filteredStudents.sort((a, b) => b.points - a.points);
  });

const openStudentDialog = () => {
  showAddStudentModal.value = true;
  loadStudents();
};

const closeStudentDialog = () => {
  showAddStudentModal.value = false;
  availableStudents.value.forEach(student => {
    student.selected = false;
  });
};

const loadStudents = async () => {
  isLoading.value = true;
  
  
  const allStudentsFromStorage = JSON.parse(localStorage.getItem('allStudents') || '[]');
  const allAvailableStudents = [...sampleStudents];
  
  allStudentsFromStorage.forEach((storageStudent: any) => {
    const existsInSample = sampleStudents.find(sample => sample.id === storageStudent.id);
    if (!existsInSample) {
      allAvailableStudents.push({
        id: storageStudent.id,
        name: storageStudent.name,
        class: storageStudent.class,
        selected: false,
        points: storageStudent.points
      });
    }
  });
  
  const currentStudentIds = students.value.map(s => s.id);
  const filteredStudents = allAvailableStudents.filter(student => !currentStudentIds.includes(student.id));
  
  availableStudents.value = [...filteredStudents];
  isLoading.value = false;
};

const toggleStudent = (student: AvailableStudent) => {
};

const addSelectedStudents = () => {
  const newlySelected = availableStudents.value.filter(student => student.selected);
  
  newlySelected.forEach(student => {
    if (!students.value.find(s => s.id === student.id)) {
      students.value.push({
        id: student.id,
        name: student.name,
        class: student.class,
        points: student.points
      });
    }
  });
  
  updateGroupInLocalStorage();
  closeStudentDialog();
};

const updateGroupInLocalStorage = () => {
  try {
    const storedGroups = localStorage.getItem('groups');
    if (storedGroups) {
      const groups: Group[] = JSON.parse(storedGroups);
      const groupIndex = groups.findIndex(group => group.id === props.groupId);
      
      if (groupIndex !== -1 && groups[groupIndex]) {
        groups[groupIndex].studentsList = students.value;
        localStorage.setItem('groups', JSON.stringify(groups));
      }
    }
  } catch (error) {
    console.error('Error updating group data in localStorage:', error);
  }
};

onMounted(() => {
  loadGroupData();
});

  </script>
  
  <style scoped>
  .search-container {
    position: relative;
    display: inline-block;
  }

  .search-icon {
    position: absolute;
    left: 12px;
    top: 50%;
    transform: translateY(-50%);
    z-index: 1;
  }

  .search-input {
    font-family: Arial;
    font-weight: 400;
    font-style: Regular;
    font-size: 14px;
    line-height: 22px;
    letter-spacing: 0%;
    padding-left: 40px;
    padding-right: 16px;
    background: #FFFFFF;
    border: 1px solid rgba(0, 0, 0, 0.15);
    border-radius: 6px;
  }

  .add-student-button {
    background: #3B4365;
    color: #FFFFFF;
    font-family: Arial;
    font-weight: 400;
    font-style: Regular;
    font-size: 14px;
    line-height: 22px;
    letter-spacing: 0%;
    padding: 5px 15px;
    border-radius: 6px;
    cursor: pointer;
  }
  .group-page {
    margin-left: 40px;
    margin-top: 32px;
  }
  
  .title-page {
    font-family: Arial;
    font-weight: 400;
    font-size: 26px;
    line-height: 100%;
    letter-spacing: 0.5%;
    display: flex;
    align-items: center;
    gap: 15px;
  }
  
  .description {
    width: 682px;
    margin-top: 32px;
    font-family: Arial;
    font-weight: 400;
    font-size: 18px;
    color: #222;
  }
  
  .tasks {
    padding-top: 24px;
  }
  
  .edit-icon-tasks {
    width: 24px;
height: 24px;


  }
.task-level{
  align-items: center;
  display: flex;
  gap: 8px;
}
.task-date{
  align-items: center;
  display: flex;
  gap: 8px;
}
  
  .tasks-title {
    font-family: Arial;
    font-weight: 400;
    font-size: 22px;
    line-height: 100%;
    color: #000;
    display: flex;
    align-items: center;
    gap: 8px;
  }
  
  .task-list {
    display: flex;
    flex-direction: row;
    gap: 24px;
    padding-top: 24px;
  }
  .title-squard {
    width: 48px;
    height: 48px;
    border-radius: 4px;
    background: #D3DDF2;
  }
  
  .task-card {
    background: #eaf8f9;
    border-radius: 10px;
    padding-top: 16px;
    padding-left: 24px;
    padding-bottom: 15px;
    width: 337px;
  }
    
  .task-info {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
  
  .task-name {
    font-family: Arial;
    font-weight: 400;
    font-style: Regular;
    font-size: 18px;
    line-height: 20px;
    letter-spacing: 0px;
    text-align: left;
    color: #222222;
  }
  
  
  .task-status {
    padding: 4px 8px;
    border-radius: 8px;
    height: 32px;
    color: white;
    font-family: Arial;
    font-weight: 400;
    font-style: Regular;
    font-size: 14px;
    line-height: 20px;
    letter-spacing: 0px;
    text-align: center;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: all 0.2s ease;
    white-space: nowrap;
    margin-top: 8px;
    width: fit-content;
  }
  
  .task-status[data-done="true"] {
    background: #007C81;
  }
  
  .task-status[data-done="false"] {
    background: #79C1C3;
  }
  
  .students {
    margin-top: 24px;
  }
  
  .students-title {
    font-family: Arial;
    font-weight: 400;
    font-size: 22px;
    line-height: 100%;
  }
  
  .controls {
    display: flex;
    gap: 12px;
    align-items: center;
    margin-bottom: 12px;
    flex-wrap: wrap;
  }

  .students-table-container {
    margin-top: 16px;
    margin-right: 94px;
  }
  
  .students-table {
    background: white;
    border-radius: 8px;
    overflow: hidden;
  }
  
  .table-header {
    display: flex;
    background-color: #EDF2F8;
    border-bottom: 1px solid #e5e5e5;
    font-family: Arial;
    font-weight: 600;
    font-size: 14px;
    color: #222222;
    height: 56px;
    justify-content: center;
    align-items: center;
    text-align: center;
  }
  
  .table-header .header-cell:not(:last-child) {
    border-right: 1px solid #0000000F;
  }
  
  .header-cell {
    font-family: Arial;
    font-weight: 400;
    font-style: Regular;
    font-size: 16px;
    line-height: 22px;
    letter-spacing: 0%;
    color: #000000E0;
    padding: 0 16px;
    display: flex;
    justify-content: center;
    align-items: center;
    text-align: center;
  }
  
  .header-cell:first-child {
    flex: 0.5;
    min-width: 60px;
    justify-content: center;
  }
  
  .header-cell:nth-child(2) {
    flex: 2;
    min-width: 200px;
    justify-content: flex-center;
  }
  
  .header-cell:nth-child(3) {
    flex: 1;
    min-width: 80px;
    justify-content: center;
  }
  
  .header-cell:nth-child(4) {
    flex: 1.2;
    min-width: 150px;
    justify-content: center;
  }
  
  .table-row {
    display: flex;
    align-items: center;
    border-bottom: 1px solid #f0f0f0;
    transition: background-color 0.2s ease;
    min-height: 56px;
  }
  
  .table-row:hover {
    background-color: #f8f9fa;
  }
  
  .table-row:last-child {
    border-bottom: none;
  }
  
  .rank-cell {
    padding: 12px 16px;
    flex: 0.5;
    min-width: 60px;
    font-family: Arial;
    font-weight: 600;
    font-size: 14px;
    color: #222222;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  
  .rank-cell.top-three {
    color: #ff6b35;
  }
  
  .name-cell {
    flex: 2;
    min-width: 200px;
    font-family: Arial;
    font-weight: 400;
    font-size: 16px;
    line-height: 22px;
    letter-spacing: 0%;
    color: #000000D9;
    padding: 12px 16px;
    display: flex;
    align-items: center;
    justify-content: center;
    text-align: center;
  }
  
  .class-cell {
    flex: 1;
    min-width: 80px;
    font-family: Arial;
    font-weight: 400;
    font-size: 16px;
    line-height: 22px;
    letter-spacing: 0%;
    color: #000000D9;
    padding: 12px 16px;
    display: flex;
    align-items: center;
    justify-content: center;
    text-align: center;
  }
  
  .points-cell {
    padding: 12px 16px;
    flex: 1.2;
    min-width: 150px;
    font-family: Arial;
    font-weight: 400;
    font-size: 14px;
    color: #222222;
    display: flex;
    align-items: center;
    justify-content: center;
    text-align: center;
    gap: 4px;
  }
  
  .lightning-icon {
    flex-shrink: 0;
  }
  
  .dialog-overlay {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: rgba(0, 0, 0, 0.5);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 1000;
    animation: fadeIn 0.2s ease-out;
  }
  
  .student-dialog-content {
    background: white;
    border-radius: 8px;
    max-width: 500px;
    width: 90%;
    max-height: 80vh;
    overflow: hidden;
    animation: slideIn 0.2s ease-out;
  }
  
  .student-dialog-header {
    padding: 20px 24px 16px;
    border-bottom: 1px solid #e5e5e5;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  
  .student-dialog-title {
    margin: 0;
    font-family: Arial;
    font-weight: 700;
    font-style: Bold;
    font-size: 24px;
    line-height: 32px;
    letter-spacing: 0px;
    vertical-align: middle;
    color: #222222;
  }
  
  .close-button {
    background: none;
    border: none;
    font-size: 24px;
    color: #666666;
    cursor: pointer;
    padding: 0;
    width: 30px;
    height: 30px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 4px;
  }
  
  .close-button:hover {
    background-color: #f5f5f5;
    color: #222222;
  }
  
  .loading-container {
    padding: 40px 24px;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 16px;
  }
  
  .loading-spinner {
    width: 40px;
    height: 40px;
    border: 4px solid #f3f3f3;
    border-top: 4px solid #007C81;
    border-radius: 50%;
    animation: spin 1s linear infinite;
  }
  
  .loading-text {
    margin: 0;
    font-family: Arial;
    font-weight: 400;
    font-size: 16px;
    color: #666666;
  }
  
  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
  
  .student-list-container {
    max-height: 400px;
    overflow-y: auto;
  }
  
  .student-table-header {
    display: flex;
    background-color: #EDF2F8;
    border-bottom: 1px solid #e5e5e5;
    padding: 12px 24px;
    font-family: Arial;
    font-weight: 600;
    font-size: 14px;
    color: #666666;
  }
  
   .header-cell:not(:last-child) {
    border-right: 1px solid #0000000F;
  }
  
  .student-table-header .header-cell {
    flex: 1;
    padding: 0;
    display: flex;
    align-items: center;
  }
  
  .student-table-header .header-cell:first-child {
    flex: 2;
    justify-content: center;
  }
  
  .student-list {
    max-height: 300px;
    overflow-y: auto;
  }
  
  .student-row {
    display: flex;
    align-items: center;
    padding: 12px 24px;
    border-bottom: 1px solid #f0f0f0;
    transition: background-color 0.2s ease;
    text-align: center;
    justify-content: center;
    align-items: center;
  }
  
  .student-row .student-class:not(:last-child) {
    border-right: 1px solid #E5E7EB;
  }
  
  .student-row:hover {
    background-color: #f8f9fa;
  }
  
  .student-row:last-child {
    border-bottom: none;
  }
  
  .student-info {
    flex: 2;
    display: flex;
    align-items: center;
    gap: 12px;
  }
  
  .student-checkbox {
    width: 18px;
    height: 18px;
    accent-color: #007C81;
    cursor: pointer;
  }
  
  .student-row .student-name {
    font-family: Arial;
    font-weight: 400;
    font-size: 14px;
    color: #222222;
    cursor: pointer;
  }
  
  .student-row .student-class {
    flex: 1;
    font-family: Arial;
    font-weight: 400;
    font-size: 16px;
    line-height: 22px;
    letter-spacing: 0%;
    color: #000000D9;
    display: flex;
    align-items: center;
    text-align: center;
    justify-content: center;
    align-items: center;
  }
  
  .student-dialog-footer {
    padding: 16px 24px 20px;
    display: flex;
    gap: 12px;
    justify-content: flex-start;
    border-top: 1px solid #e5e5e5;
  }
  
  .dialog-button {
    padding: 8px 16px;
    border: none;
    border-radius: 8px;
    cursor: pointer;
    transition: all 0.2s ease;
    min-width: 80px;
  }
  
  .dialog-button-cancel {
    font-family: 'Montserrat', sans-serif;
    font-weight: 700;
    font-size: 16px;
    line-height: 22px;
    letter-spacing: 0px;
    text-align: center;
    border: 1px solid #00000029;
    background-color: #FFFFFF;
    color: #222222;
  }
  
  .dialog-button-cancel:hover {
    background-color: #e5e5e5;
  }
  
  .dialog-button-confirm {
    font-family: 'Montserrat', sans-serif;
    font-weight: 700;
    font-size: 16px;
    line-height: 24px;
    letter-spacing: 0%;
    background-color: #007C81;
    color: white;
  }
  
  .dialog-button-confirm:hover {
    background-color: #006a6e;
  }
  
  @keyframes fadeIn {
    from {
      opacity: 0;
    }
    to {
      opacity: 1;
    }
  }
  
  @keyframes slideIn {
    from {
      opacity: 0;
      transform: translateY(-20px) scale(0.95);
    }
    to {
      opacity: 1;
      transform: translateY(0) scale(1);
    }
  }

  @media (max-width: 700px) {
    .group-page { padding: 12px }
    .task-card { flex-direction: column; align-items: flex-start; gap: 8px }
    .controls { flex-direction: column; align-items: stretch }
    .modal-content {
      width: 95%;
      margin: 20px;
    }
  }
  </style>
  