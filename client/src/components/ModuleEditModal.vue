<template>
  <div class="modal-backdrop">
    <div class="modal">
      <h3>Bearbeite Modul</h3>

      <label>Modul Name:</label>
      <input v-model="form.name" />

      <label>Status:</label>
      <select v-model="form.status">
        <option value="geplant">geplant</option>
        <option value="belegt">belegt</option>
        <option value="abgeschlossen">abgeschlossen</option>
      </select>

      <label>LP:</label>
      <input type="number" v-model.number="form.lp" />

      <label>Note:</label>
      <input type="number" step="0.1" v-model.number="form.note" />

      <label>Benotet?</label>
      <select v-model="form.graded">
        <option value="benotet">benotet</option>
        <option value="unbenotet">unbenotet</option>
      </select>

      <label>Ortalamayı etkiliyor mu?</label>
      <select v-model="form.countsInAverage">
        <option value="ja">ja</option>
        <option value="nein">nein</option>
      </select>

      <div style="margin-top: 1rem; display:flex; gap: .5rem;">
        <button @click="save">Kaydet</button>
        <button @click="$emit('close')">Kapat</button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive } from 'vue'
import { api } from '../api'

const props = defineProps<{ module: any }>()
const emit = defineEmits(['close', 'saved'])

const form = reactive({ ...props.module })

async function save() {
  await api.put(`/api/modules/${form._id}`, form)
  emit('saved') // Liste + endnote güncellenecek
  emit('close')
}
</script>

<style scoped>
.modal-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,.45);
  display: flex;
  align-items: center;
  justify-content: center;
}
.modal {
  background: white;
  padding: 1.5rem;
  border-radius: 8px;
  width: 350px;
}
.modal label {
  display: block;
  margin-top: .5rem;
  font-size: .9rem;
}
.modal input, .modal select {
  width: 100%;
  padding: .3rem;
  margin-top: .2rem;
}
</style>
