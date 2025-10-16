<template>
    <div class="new-group-page">
      <div class="new-group-form">
        <div class="title">Новая группа</div>
        <div class="textarea-column">
          <textarea 
            v-model="groupName" 
            class="textarea-name" 
            placeholder="Название"
            :class="{ 'error': errors.name }"
          ></textarea>
          <div v-if="errors.name" class="error-message">{{ errors.name }}</div>
          <textarea 
            v-model="groupDescription" 
            class="textarea-description" 
            placeholder="Описание"
            :class="{ 'error': errors.description }"
          ></textarea>
          <div v-if="errors.description" class="error-message">{{ errors.description }}</div>
        </div>
      </div>
      <div class="new-group-side-panel">
        <div class="title-students">Ученики</div>
        <div v-if="selectedStudents.length === 0" class="students-add">
          <div class="add-placeholder" @click="openStudentDialog">
            <AppIcon name="plus-student" size="48" />
            <span class="placeholder-text">Добавьте учеников</span>
          </div>
        </div>
        
        <div v-else class="students-table-container">
          <div class="students-table">
            <div class="table-header">
              <div class="header-cell">Место</div>
              <div class="header-cell">ФИО</div>
              <div class="header-cell">Класс</div>
              <div class="header-cell">Количество баллов</div>
              <div class="header-cell"></div>
            </div>
            
            <div v-for="(student, index) in rankedStudents" :key="student.id" class="table-row">
              <div class="rank-cell" :class="{ 'top-three': index < 3 }">{{ index + 1 }}</div>
              <div class="name-cell">{{ student.name }}</div>
              <div class="class-cell">{{ student.class }}</div>
              <div class="points-cell">
                {{ student.points }}
                <AppIcon name="flash" />
              </div>
              <div class="action-cell">
                <button @click="removeStudent(student.id)" class="delete-button">
                  <AppIcon name="delete" />
                </button>
              </div>
            </div>
          </div>
        </div>
        <div class="buttons">
          <button 
            class="positive-button" 
            :class="{ 'has-students': selectedStudents.length > 0 }"
            @click="createGroup"
            :disabled="isCreating"
          >
            {{ isCreating ? 'Создание...' : 'Создать группу' }}
          </button>
          <button class="negative-button" @click="cancelCreation">Отменить</button>
        </div>
      </div>
  
      <div v-if="showStudentDialog" class="dialog-overlay" @click="closeStudentDialog">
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
import { ref, onMounted, computed } from 'vue';
import { useRouter } from 'vue-router';
import AppIcon from '../ui/AppIcon.vue';

const router = useRouter();

const groupName = ref('');
const groupDescription = ref('');
const isCreating = ref(false);

const errors = ref({
  name: '',
  description: ''
});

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
  
  const showStudentDialog = ref(false);
  const isLoading = ref(false);
  
  interface Student {
    id: number;
    name: string;
    class: string;
    selected: boolean;
    points: number;
  }

  const availableStudents = ref<Student[]>([]);
  const selectedStudents = ref<Student[]>([]);
  
  const sampleStudents = [
    { id: 1, name: 'Иванова София Максимовна', class: '11.1', selected: false, points: 245 },
    { id: 2, name: 'Петров Артём Денисович', class: '10.3', selected: false, points: 198 },
    { id: 3, name: 'Сидорова Анастасия Кирилловна', class: '9.2', selected: false, points: 187 },
    { id: 4, name: 'Кузнецов Дмитрий Сергеевич', class: '11.3', selected: false, points: 172 },
    { id: 5, name: 'Васильева Мария Ильинична', class: '10.1', selected: false, points: 156 },
];
  
  const rankedStudents = computed(() => {
    return [...selectedStudents.value].sort((a, b) => b.points - a.points);
  });
  
  const openStudentDialog = () => {
    showStudentDialog.value = true;
    loadStudents();
  };
  
  const closeStudentDialog = () => {
    showStudentDialog.value = false;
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
    
    availableStudents.value = [...allAvailableStudents];
    isLoading.value = false;
  };
  
  const toggleStudent = (student: Student) => {
  };
  
  const addSelectedStudents = () => {
    const newlySelected = availableStudents.value.filter(student => student.selected);
    
    newlySelected.forEach(student => {
      if (!selectedStudents.value.find(s => s.id === student.id)) {
        selectedStudents.value.push({ ...student, selected: false });
      }
    });
    
    closeStudentDialog();
  };
  
  const removeStudent = (studentId: number) => {
    selectedStudents.value = selectedStudents.value.filter(student => student.id !== studentId);
  };

  const validateForm = () => {
    errors.value = { name: '', description: '' };
    let isValid = true;

    if (!groupName.value.trim()) {
      errors.value.name = 'Название группы обязательно';
      isValid = false;
    } else if (groupName.value.trim().length < 3) {
      errors.value.name = 'Название должно содержать минимум 3 символа';
      isValid = false;
    }

    if (!groupDescription.value.trim()) {
      errors.value.description = 'Описание группы обязательно';
      isValid = false;
    } else if (groupDescription.value.trim().length < 10) {
      errors.value.description = 'Описание должно содержать минимум 10 символов';
      isValid = false;
    }

    if (selectedStudents.value.length === 0) {
      isValid = false;
    }

    return isValid;
  };

  const generateGroupId = () => {
    return Date.now().toString() + Math.random().toString(36).substr(2, 9);
  };

  const getRandomImages = (): { backgroundImage: string; overlayImage: string } => {
    const backgrounds = [
      '/src/assets/oragebackground.png',
      '/src/assets/bluebackground.png',
      '/src/assets/greenbackground.png'
    ];
    const overlays = [
      'award',
      'note',
      'calculator'
    ];
    
    const bgIndex = Math.floor(Math.random() * backgrounds.length);
    return {
      backgroundImage: backgrounds[bgIndex] || '/src/assets/oragebackground.png',
      overlayImage: overlays[bgIndex] || 'award'
    };
  };

  const createGroup = async () => {
    if (!validateForm()) {
      return;
    }

    isCreating.value = true;

    try {
      const existingGroups = JSON.parse(localStorage.getItem('groups') || '[]');
      
      const totalPoints = selectedStudents.value.reduce((sum, student) => sum + student.points, 0);
      
      const images = getRandomImages();
      
      const newGroup: Group = {
        id: generateGroupId(),
        title: groupName.value.trim(),
        students: selectedStudents.value.length.toString(),
        backgroundImage: images.backgroundImage,
        overlayImage: images.overlayImage,
        points: totalPoints,
        description: groupDescription.value.trim(),
        tasks: [
          {
            id: 1,
            name: 'Первое задание группы',
            startDate: new Date().toISOString().split('T')[0] || '2025-01-01',
            endDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString().split('T')[0] || '2025-01-15',
            level: 'Школьный уровень',
            done: false
          }
        ],
        studentsList: selectedStudents.value.map(student => ({
          id: student.id,
          name: student.name,
          class: student.class,
          points: student.points
        }))
      };

      existingGroups.push(newGroup);
      
      localStorage.setItem('groups', JSON.stringify(existingGroups));
      
      router.push({ name: 'home' });
      
    } catch (error) {
      console.error('Error creating group:', error);
    } finally {
      isCreating.value = false;
    }
  };

  const cancelCreation = () => {
    router.push({ name: 'home' });
  };
  
  onMounted(() => {
  });
  </script>
  
  <style scoped>
  .new-group-page {
    display: flex;
    flex-direction: column;
    height: 100vh;
    min-height: 600px;
    box-sizing: border-box;
  }
  
  .new-group-form {
    flex: 1 1 0;
    padding-top: 32px;
    padding-left: 40px;
    box-sizing: border-box;
    display: flex;
    flex-direction: column;
  }
  
  .new-group-side-panel {
    flex: 1 1 0;
    padding-top: 32px;
    padding-left: 40px;
    box-sizing: border-box;
    display: flex;
    flex-direction: column;
  }
  
  .title-students {
    font-family: Arial;
    font-weight: 400;
    font-style: Regular;
    font-size: 22px;
    line-height: 100%;
    letter-spacing: 0.5%;
    vertical-align: middle;
  }
  
  .title {
    font-family: Arial;
    font-weight: 400;
    font-style: Regular;
    font-size: 26px;
    line-height: 100%;
    letter-spacing: 0.5%;
    vertical-align: middle;
  }
  
  .textarea-column {
    margin-top: 25px;
    display: flex;
    flex-direction: column;
    gap: 16px;
  }
  
  .textarea-name {
    padding: 9px 12px 31px;
    isolation: isolate;
    resize: none;
    overflow: hidden;
    width: 452px;
    height: 49px;
    border: 2px solid rgba(0, 0, 0, 0.16);
    border-radius: 2px;
    font-family: Arial;
    font-weight: 400;
    font-style: Regular;
    font-size: 24px;
    line-height: 100%;
    letter-spacing: 1%;
    color: #222222;
  }
  
  .textarea-name::placeholder {
    color: #BFBFBF;
  }
  
  .textarea-description::placeholder {
    color: #BFBFBF;
  }

  .error-message {
    color: #dc3545;
    font-size: 14px;
    margin-top: 4px;
    font-family: Arial;
  }

  .textarea-name.error,
  .textarea-description.error {
    border-color: #dc3545;
  }
  
  .textarea-description {
    padding: 9px 12px 31px;
    isolation: isolate;
    resize: none;
    overflow: hidden;
    width: 502px;
    height: 91px;
    border: 2px solid rgba(0, 0, 0, 0.16);
    border-radius: 2px;
    font-family: Arial;
    font-weight: 400;
    font-style: Regular;
    font-size: 18px;
    line-height: 100%;
    letter-spacing: 0%;
    color: #222222;
  }
  
  .buttons {
    margin-top: 32px;
  }
  
  .students-add {
    display: flex;
    flex-direction: column;
  }
  
  .add-placeholder {
    margin-top: 16px;
    margin-right: 94px;
    height: 200px;
    border: 1px dashed #737E95;
    border-radius: 8px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 12px;
    transition: all 0.2s ease;
  }
  
  .add-placeholder:hover {
    border-color: rgba(0, 0, 0, 0.24);
    background-color: rgba(0, 0, 0, 0.04);
  }
  
  .placeholder-icon {
    width: 48px;
    height: 48px;
    opacity: 0.4;
    color: #007C81;
  }
  
  .placeholder-text {
    font-family: Arial;
    font-weight: 400;
    font-style: Regular;
    font-size: 24px;
    line-height: 100%;
    letter-spacing: 0%;
    text-align: center;
    color: #007C81;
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
  
  .header-cell:last-child {
    flex: 0.3;
    min-width: 50px;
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
  
  .action-cell {
    padding: 12px 16px;
    flex: 0.3;
    min-width: 50px;
    display: flex;
    justify-content: center;
    align-items: center;
  }
  
  .delete-button {
    background: none;
    border: none;
    cursor: pointer;
    padding: 4px;
    border-radius: 4px;
    transition: background-color 0.2s ease;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  
  .delete-button:hover {
    background-color: #f5f5f5;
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
  
  .positive-button {
    background-color: #79C1C3;
    color: white;
    border: none;
    font-family: Arial;
    font-weight: 700;
    font-style: Bold;
    font-size: 16px;
    line-height: 24px;
    letter-spacing: 0%;
    cursor: pointer;
    transition: background-color 0.2s ease;
    padding: 12px 24px;
    border-radius: 8px;
  }
  
  .positive-button:hover:not(:disabled) {
    background-color: #006a6e;
  }
  
  .positive-button.has-students {
    background-color: #007C81;
  }
  
  .positive-button.has-students:hover:not(:disabled) {
    background-color: #006a6e;
  }

  .positive-button:disabled {
    background-color: #cccccc;
    cursor: not-allowed;
    opacity: 0.6;
  }
  
  .negative-button {
    background-color: #FFFFFF;
    color: #222222;
    border: 1px solid #00000029;
    font-family: Arial;
    font-weight: 700;
    font-style: Bold;
    font-size: 16px;
    line-height: 24px;
    letter-spacing: 0%;
    cursor: pointer;
    transition: background-color 0.2s ease;
    padding: 12px 24px;
    border-radius: 8px;
    margin-left: 12px;
  }
  
  .negative-button:hover {
    background-color: #e5e5e5;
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
  </style>