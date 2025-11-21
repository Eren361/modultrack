<template>
  <form @submit.prevent="submit" style="display:flex; gap:.5rem; flex-wrap:wrap; margin-bottom: 1rem;">
    <input v-model="name" placeholder="Modul Name" required />
    <select v-model="status">
      <option value="geplant">geplant</option>
      <option value="belegt">belegt</option>
      <option value="abgeschlossen">abgeschlossen</option>
    </select>
    <input v-model.number="lp" type="number" min="0" placeholder="LP" />
    <input v-model.number="note" type="number" step="0.1" min="1.0" max="5.0"  :disabled="graded === 'unbenotet'"
  @wheel="handleNoteScroll" @wheel.passive="false" placeholder="Note" />
    <select v-model="graded">
      <option value="benotet">benotet</option>
      <option value="unbenotet">unbenotet</option>
    </select>
    <select v-model="countsInAverage">
      <option value="ja">Ø etkiliyor</option>
      <option value="nein">Ø etkilemiyor</option>
    </select>
    <button type="submit">Add Modul</button>
    <span v-if="message">{{ message }}</span>
  </form>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import { api } from '../api'


const name = ref('')
const status = ref<'geplant' | 'belegt' | 'abgeschlossen'>('geplant')
const lp = ref(6)
const note = ref<number | null>(null)
const graded = ref<'benotet' | 'unbenotet'>('benotet')
const countsInAverage = ref<'ja' | 'nein'>('ja')
const message = ref('')
const allowedNotes = [
  1.0, 1.3, 1.7, 2.0, 2.3, 2.7,
  3.0, 3.3, 3.7, 4.0, 5.0
];


const emit = defineEmits<{ (e: 'created'): void }>()

async function submit() {
  await api.post('/api/modules', {
    name: name.value,
    status: status.value,
    lp: lp.value,
    note: note.value,
    graded: graded.value,
    countsInAverage: countsInAverage.value,
  })
  message.value = 'Created!'
  name.value = ''
  emit('created')
  setTimeout(() => (message.value = ''), 1200)
}



function handleNoteScroll(event: WheelEvent) {
  if (graded.value === 'unbenotet') return;

  event.preventDefault();
  const current = note.value !== null ? Number(note.value) : null;

  if (current === null) {
    note.value = allowedNotes[0];
    return;
  }

  const index = allowedNotes.indexOf(current);
  if (index === -1) return;

  if (event.deltaY < 0 && index > 0) {
    note.value = allowedNotes[index - 1];
  } else if (event.deltaY > 0 && index < allowedNotes.length - 1) {
    note.value = allowedNotes[index + 1];
  }

  if (note.value === 5.0) {
    countsInAverage.value = 'nein';
  }
}
watch(graded, (value) => {
  if (value === 'unbenotet') {
    note.value = null;
    countsInAverage.value = 'nein';
  }
});
</script>
<!-- toplam lp gözüksün en altta ekle-->