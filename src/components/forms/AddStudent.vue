<template>
    <div class="container">
      <div class="title">Новый ученик</div>
      <textarea 
        class="textarea" 
        placeholder="ФИО*"
        v-model="studentName"
      ></textarea>
      <div class="gender-select-block">
        <label class="gender-label">
          Пол<span class="required-asterisk">*</span>:
        </label>
        <div class="gender-buttons">
          <button 
            class="gender-button" 
            :class="{ active: selectedGender === 'male' }"
            @click="selectGender('male')"
          >
            Мужской
          </button>
          <button 
            class="gender-button" 
            :class="{ active: selectedGender === 'female' }"
            @click="selectGender('female')"
          >
            Женский
          </button>
        </div>
      </div>
      <div class="date-select-block">
        <label class="date-label">
          Дата рождения<span class="required-asterisk">*</span>:
        </label>
        <div class="date-input-container">
          <input 
            type="date" 
            class="date-input" 
            v-model="dateOfBirth"
          />
        </div>
      </div>

      <div class="class-select-block inline-class-select-block">
        <label for="class-select" class="class-label inline-class-label">
          Класс обучения<span class="required-asterisk">*</span>:
        </label>
        
        <select 
          id="class-select" 
          class="select inline-class-select"
          v-model="selectedClass"
        >
          <option value="" disabled selected hidden>Выберите класс</option>
          <option value="1">1 класс</option>
          <option value="2">2 класс</option>
          <option value="3">3 класс</option>
          <option value="4">4 класс</option>
          <option value="5">5 класс</option>
          <option value="6">6 класс</option>
          <option value="7">7 класс</option>
          <option value="8">8 класс</option>
          <option value="9">9 класс</option>
          <option value="10">10 класс</option>
          <option value="11">11 класс</option>
        </select>
      </div>
      <div class="buttons">
        <button 
          class="positive-button" 
          @click="addStudent"
        >
          Добавить ученика
        </button>
        <button class="negative-button" @click="cancel">Отменить</button>
      </div>
    </div>
  </template>
  
  <script setup lang="ts">
  import { ref } from 'vue'
  import { useRouter } from 'vue-router'
  
  const router = useRouter()
  
  const studentName = ref<string>('')
  const selectedGender = ref<string | null>(null)
  const dateOfBirth = ref<string>('')
  const selectedClass = ref<string>('')
  
  
  interface Student {
    id: number;
    name: string;
    class: string;
    points: number;
  }
  
  const selectGender = (gender: string) => {
    selectedGender.value = gender
  }
  
  const generateRandomPoints = (): number => {
    return Math.floor(Math.random() * 251) + 50;
  }
  
  
  const addStudent = () => {
    const newStudent: Student = {
      id: Date.now(),
      name: studentName.value.trim(),
      class: selectedClass.value + '.1',
      points: generateRandomPoints()
    }
    
    const existingStudents = JSON.parse(localStorage.getItem('allStudents') || '[]')
    existingStudents.push(newStudent)
    localStorage.setItem('allStudents', JSON.stringify(existingStudents))
    
    router.push({ name: 'home' })
  }
  
  const cancel = () => {
    router.push({ name: 'home' })
  }
  </script>
    
  <style scoped>
  .container {
    padding-top: 32px;
    padding-left: 40px;
  }
  
  .title {
    font-family: Arial;
    font-weight: 400;
    font-size: 26px;
    line-height: 100%;
    letter-spacing: 0.5%;
    color: #000000;
  }
  
  .textarea {
    margin-top: 24px;
    padding: 9px 12px;
    resize: none;
    width: 452px;
    height: 49px;
    border: 2px solid rgba(0, 0, 0, 0.16);
    border-radius: 2px;
    font-family: 'Montserrat', sans-serif;
    font-weight: 400;
    font-size: 16px;
    line-height: 1.4;
    letter-spacing: 0.5px;
    transition: border-color 0.2s ease;
  }
  
  
  .class-select-block {
    margin-top: 24px;
    margin-bottom: 16px;
    display: flex;
    flex-direction: row;
    align-items: center;
    white-space: nowrap;
    overflow: hidden;
    gap: 12px;
  }
  
  .class-label {
    font-family: Arial;
    font-weight: 400;
    font-size: 22px;
    line-height: 100%;
    letter-spacing: 0.5%;
    color: #000000;
  }
  
  .required-asterisk {
    color: #038587;
  }
  
  .select {
    width: 219px;
    height:32px;
    border: 1px solid #D9D9D9;
    border-radius: 6px;
    background: #fff;
    font-family: Arial;
    font-weight: 400;
    font-style: Regular;
    font-size: 14px;
    line-height: 22px;
    letter-spacing: 0%;
    color: #000000;
    padding-top: 5px;
    padding-bottom: 5px;
    padding-left: 12px;
    transition: border-color 0.2s ease;
  }
  

  
  .positive-button {
    padding: 0px 16px;
    border-style: none;
    width: 178px;
    height: 40px;
    background: #79C1C3;
    border-radius: 8px;
    font-family: Arial;
    font-weight: 700;
    font-size: 16px;
    line-height: 24px;
    color: #FFFFFF;
    transition: background 0.2s, box-shadow 0.2s;
    cursor: pointer;
  }
  
  
  
  .positive-button:active:not(:disabled) {
    background: #539293;
    box-shadow: 0 2px 8px rgba(121,193,195,0.25) inset;
  }
  
  .positive-button:disabled {
    background: #cccccc;
    cursor: not-allowed;
    opacity: 0.6;
  }
  
  .buttons {
    margin-top: 55px;
    display: flex;
    gap: 20px;
  }
  
  .negative-button {
    padding: 0px 16px;
    width: 111px;
    height: 40px;
    background: #FFFFFF;
    border: 1px solid rgba(0, 0, 0, 0.15);
    border-radius: 8px;
    font-family: Arial;
    font-weight: 700;
    font-size: 16px;
    line-height: 24px;
    transition: background 0.2s, color 0.2s, border 0.2s, box-shadow 0.2s;
    cursor: pointer;
  }
  

  
  .negative-button:active {
    background: #e9eaea;
    color: #539293;
    border: 1.5px solid #539293;
    box-shadow: 0 2px 8px rgba(121,193,195,0.15) inset;
  }
  
  .gender-select-block {
    margin-top: 24px;
    margin-bottom: 16px;
    display: flex;
    flex-direction: row;
    align-items: center;
    gap: 12px;
  }
  
  .gender-label {
    font-family: Arial;
    font-weight: 400;
    font-size: 22px;
    line-height: 100%;
    letter-spacing: 0.5%;
    color: #000000;
  }
  
  .gender-buttons {
    display: flex;
    gap: 8px;
  }
  
  .gender-button {
    width: 74px;
    height: 36px;
    border: none;
    background: #F5E6DF;
    color: #F57B32;
    font-family: Arial;
    font-weight: 400;
    font-size: 14px;
    line-height: 20px;
    cursor: pointer;
    transition: all 0.2s ease;
    border-radius: 6px;
  }
  
  
  
  .gender-button.active {
    background: #79C1C3;
    color: #F5F5DC;
  }
  
  
  .date-select-block {
    margin-top: 24px;
    margin-bottom: 16px;
    display: flex;
    flex-direction: row;
    align-items: center;
    gap: 12px;
  }
  
  .date-label {
    font-family: Arial;
    font-weight: 400;
    font-size: 22px;
    line-height: 100%;
    letter-spacing: 0.5%;
    color: #000000;
    white-space: nowrap;
  }
  
  .date-input-container {
    position: relative;
    display: inline-block;
  }
  
  .date-input {
    border: 1px solid #D9D9D9;
    border-radius: 6px;
    font-family: Arial;
    font-weight: 400;
    font-size: 16px;
    color: #222;
    background: #fff;
    outline: none;
    height: 40px;
    width: 156px;
    border-radius: 8px;
    box-sizing: border-box;
    transition: border-color 0.2s ease;
  }
  

  .date-input::-webkit-calendar-picker-indicator {
    display: none !important;
    -webkit-appearance: none !important;
    opacity: 0 !important;
    position: absolute !important;
    right: -9999px !important;
  }
  
  .date-input::-moz-calendar-picker-indicator {
    display: none !important;
    -moz-appearance: none !important;
    opacity: 0 !important;
  }
  
  .date-input::-ms-clear {
    display: none !important;
  }
  
  .date-input::-ms-reveal {
    display: none !important;
  }
  
  .date-input:focus {
    border-color: #539293;
  }
  
  .date-input::-webkit-input-placeholder {
    color: transparent;
  }
  
  .date-input::-moz-placeholder {
    color: transparent;
  }
  
  .date-input:-ms-input-placeholder {
    color: transparent;
  }
  
  .date-input::placeholder {
    color: transparent
  }
  
  .calendar-icon {
    position: absolute;
    right: 12px;
    top: 50%;
    transform: translateY(-50%);
    pointer-events: none;
    opacity: 0.6;
  }
  </style>