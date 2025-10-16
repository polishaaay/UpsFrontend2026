<template>
  <div class="app">
    <Sidebar />
    <main class="main-content">
      <router-view/>
    </main>
  </div>
</template>

<script lang="ts">
import Sidebar from './components/layout/Sidebar.vue'

export default {
  components: { Sidebar }
}
</script>

<style>
.app {
  display: flex;
}
.main-content {
  flex: 1;
}
</style>
