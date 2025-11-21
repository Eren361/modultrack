<template>
  <main style="max-width: 900px; margin: 2rem auto; padding: 1rem;">
    <h1>ModulTrack</h1>
    <h2>Manage your university modules</h2>

    <!-- Modül ekleme formu -->
    <ModuleForm @created="handleCreated" />

    <!-- Modül listesi -->
    <ModuleList ref="list" />
    
  </main>
  
</template>

<script setup lang="ts">
import { ref } from 'vue'
import ModuleForm from './components/ModuleForm.vue'
import ModuleList from './components/ModuleList.vue'

// ModuleList komponentine erişim
const list = ref<InstanceType<typeof ModuleList> | null>(null)

// Formdan "created" eventi gelince, listeyi ve endnote'u yeniliyoruz
function handleCreated() {
  list.value?.reload()     // reload = load() + loadEndnote() (onu birazdan onaylayacağız)
}

</script>

<style>
body {
  background-color: #f2f8ff;
}
</style>



