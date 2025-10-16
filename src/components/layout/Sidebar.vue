<template>
  <aside class="sidebar">
    <div class="sidebar-components">
      <div class="sidebar-header">
        <div class="sidebar-header-text">ХОГВАРДС</div>
      </div>
      <div class="burger-menu">
        <div class="menu-item" :class="{ active: isOpen }" @click="toggleGroups">
          <span>
            <AppIcon name="teacher" />
            Группы
          </span>
            <AppIcon name="chevron" :class="`icon-arrow ${isOpen ? 'rotated' : ''}`" />
        </div>


        <div class="submenu" :class="{ show: isOpen }">
          <div class="submenu-item" @click="navigateToNewGroup">
            Новая группа <AppIcon name="plus" />
          </div>
          <div class="submenu-item" @click="navigateToAllGroups">
            Все группы
          </div>
        </div>
      </div>



      <div class="sidebar-nav">
        <div class="sidebar-adduser" @click="navigateToAddStudent">
          <AppIcon name="add-user" />
          Добавить ученика
        </div>
      </div>

      <div class="sidebar-diver"></div>

      <div class="sidebar-footer">
        <div class="sidebar-adduser">
          <AppIcon name="notification" />
          Уведомления
        </div>
      </div>
    </div>
  </aside>
</template>

<script lang="ts">
import { useRouter } from 'vue-router';
import AppIcon from "@/components/ui/AppIcon.vue";

export default {
  name: 'AppSidebar',
  components: { AppIcon },
  setup() {
    const router = useRouter();
    
    return {
      router
    };
  },
  data() {
    return {
      isOpen: false
    }
  },
  methods: {
    toggleGroups() {
      this.isOpen = !this.isOpen;
    },
    

    navigateToNewGroup() {
      this.router.push({ name: 'new-group' });
      this.isOpen = false;
    },
    

    navigateToAllGroups() {
      this.router.push({ name: 'home' });
      this.isOpen = false; 
    },
    
    navigateToAddStudent() {
      this.router.push({ name: 'add-student' });
    },
  }
}
</script>



<style scoped>
.sidebar {
  width: 256px;
  height: 100vh;
  background: #D5F4F6;
  display: flex;
  flex-direction: column;
}

.sidebar-components {
  padding: 24px 30px 24px 24px;
  display: flex;
  flex-direction: column;
  height: 100%;
}

.sidebar-header-text {
  width: 150px;
  height: 36px;
  font-family: 'Montserrat', sans-serif;
  font-weight: 900;
  font-size: 24px;
  line-height: 100%;
  letter-spacing: -0.44px;
  color: #222222;
  margin-bottom: 20px;
}

.sidebar-diver {
  background: #87E6E8;
  width: 208px;
  height: 1.5px;
  border-radius: 2px;
  margin: 16px 0;
}

.sidebar-adduser {
  width: 208px;
  height: 42px;
  gap: 12px;
  border-radius: 8px;
  padding: 10px 12px;
  display: flex;
  align-items: center;
  cursor: pointer;
  transition: background-color 0.2s ease;
  font-family: 'Montserrat', sans-serif;
  font-weight: 400;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: 0px;
  color: #222222;
}

.sidebar-adduser:hover {
  background-color: #B1ECED;
}

.sidebar-footer {
  margin-top: auto;
}

.burger-menu {
  overflow: hidden;

}

.menu-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 42px;
  gap: 12px;
  border-radius: 8px;
  padding: 10px 12px;
}

.menu-item:hover {
  background-color: #B1ECED;
}

.menu-item.active {
  background-color: #B1ECED;
}

.menu-item span:first-child {
  display: flex;
  align-items: center;
  gap: 8px;
}

.menu-item svg {
  width: 20px;
  height: 20px;
}

.menu-item .icon-arrow {
  font-size: 18px;
  transform: rotate(0deg);
  transition: transform 0.3s;
}

.menu-item.active .icon-arrow {
  transform: rotate(180deg);
}

.submenu {
  max-height: 0;
  overflow: hidden;
  transition: max-height 0.3s ease-out;
  margin-top: 8px;
  margin-right: 8px;
  gap: 8px
}

.submenu.show {
  max-height: 250px; 
}

.submenu-item {
  height: 28px;
  gap: 8px;
  border-radius: 8px;
  padding: 8px 8px 8px 40px;
  margin-top: 8px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-family: 'Montserrat', sans-serif;
  font-weight: 400;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: 0px;
  box-sizing: border-box;
}

.submenu-item:hover {
  background-color: #B1ECED;
}
</style>
