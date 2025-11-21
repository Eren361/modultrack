<template>
  <div>
    <div style="display:flex; gap:.5rem; align-items:center; margin:.5rem 0;">
      <input v-model="q" placeholder="Module suchen..." @input="debounced()" />
      <select v-model="status" @change="load()">
        <option value="">alle</option>
        <option value="geplant">geplant</option>
        <option value="belegt">belegt</option>
        <option value="abgeschlossen">abgeschlossen</option>
      </select>
      <button @click="load()">Refresh</button>
    </div>

    <div v-if="loading">Loading...</div>
    <div v-else-if="items.length === 0">Keine Module.</div>

    <table v-else style="width: 100%; border-collapse: collapse;">
      <thead>
        <tr style="background:#ffe4e6; color: #333;">
          <th style="padding: 8px; border-bottom: 1px solid #ddd;">Modul Name</th>
          <th style="padding: 8px; border-bottom: 1px solid #ddd;">Status</th>
          <th style="padding: 8px; border-bottom: 1px solid #ddd;">LP</th>
          <th style="padding: 8px; border-bottom: 1px solid #ddd;">Note</th>
          <th style="padding: 8px; border-bottom: 1px solid #ddd;">Benotet?</th>
          <th style="padding: 8px; border-bottom: 1px solid #ddd;">Ø</th>
          <th style="padding: 8px; border-bottom: 1px solid #ddd;">Actions</th>
        </tr>
      </thead>
      <tbody>
        <tr
          v-for="m in items"
          :key="m._id"
          style="transition: background 0.2s ease;"
          @mouseover="hover = m._id"
          @mouseleave="hover = null"
          :style="{ background: hover === m._id ? '#f0f9ff' : 'white' }"
        >
          <td style="padding: 8px;">{{ m.name }}</td>
          <td style="padding: 8px;">{{ m.status }}</td>
          <td style="padding: 8px;">{{ m.lp }}</td>
          <td style="padding: 8px;">{{ m.note ?? '-' }}</td>
          <td style="padding: 8px;">{{ m.graded }}</td>
          <!-- <td style="padding: 8px;" title="fließt dieses Modul in die Durchschnittsnote ein?"> {{ m.countsInAverage }}</td> -->
           
          <!-- etkileme kutucuğu için not, üstteki satırın yerine -->
          <td
  style="padding: 8px; position: relative;"
  @mouseover="tooltip = m._id"
  @mouseleave="tooltip = null"
>
  {{ m.countsInAverage }}

  <div
    v-if="tooltip === m._id"
    class="tooltip-box"
    style="
      position: absolute;
      top: -35px;
      left: 0;
      background: black;
      color: white;
      padding: 4px 8px;
      border-radius: 4px;
      font-size: 12px;
      white-space: nowrap;
      transform: translateY(-5px);
    "
  >
    Einfluss auf Endnote
  </div>
</td>

          <td style="padding: 7px;">
            <button @click="edit(m)">Edit</button>
            <button @click="remove(m._id)">Delete</button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
  <div v-if="endnote !== null" class="endnote-box">
  <strong>Endnote: {{ endnote }}</strong>
</div>
<ModuleEditModal
  v-if="editingModule"
  :module="editingModule"
  @close="editingModule = null"
  @saved="reload"/>

<div v-if="items.length > 0" style="margin-top: 1rem; font-weight: bold;">
  Gesamt LP: {{ totalLP }}
</div>

</template>

<script setup lang="ts">
const tooltip = ref<string | null>(null)

import ModuleEditModal from './ModuleEditModal.vue'
import { ref, onMounted } from 'vue'
import { api } from '../api'
import { computed } from 'vue'

const totalLP = computed(() => {
  return items.value.reduce((sum, m) => sum + (m.lp || 0), 0)
})

// Make sure ModuleEditModal.vue exists in the same folder, or update the path below if it's in a different location
const editingModule = ref<any | null>(null)

function edit(m: any) {
  editingModule.value = { ...m } // Kopya ile çalışıyoruz
}

const items = ref<any[]>([])
const loading = ref(false)
const status = ref('')
const q = ref('')
const hover = ref<string | null>(null)

let timer: any = null
const debounced = () => {
  clearTimeout(timer)
  timer = setTimeout(load, 300)
}

async function load() {
  loading.value = true
  try {
    const res = await api.get('/api/modules', {
      params: {
        status: status.value || undefined,
        q: q.value || undefined,
      },
    })
    items.value = res.data.items
  } finally {
    loading.value = false
  }
}

async function remove(id: string) {
  await api.delete(`/api/modules/${id}`)
  await load()
  await loadEndnote()
}

const endnote = ref(null);

async function loadEndnote() {
  const res = await fetch("http://localhost:4000/endnote");
  const data = await res.json();
  endnote.value = data.endnote;
}

onMounted(() => {
  loadEndnote();
});

onMounted(load)

function reload() {
  load()
  loadEndnote()
}

defineExpose({ reload })

</script>

<style scoped>
.endnote-box {
  margin-top: 20px;
  padding: 12px;
  background: #eef6ff;
  border-left: 4px solid #4a90e2;
  border-radius: 6px;
  font-size: 18px;
  font-weight: 500;
  width: fit-content;
}
</style>
