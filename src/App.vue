<template>
  <div class="min-h-screen bg-gray-50 p-4">
    <div class="max-w-4xl mx-auto">
      <AppHeader />
      <RecordForm 
        :editingBook="editingBook" 
        @save="handleSave" 
        @cancel="cancelEdit" 
      />
      <RecordList 
        :records="records" 
        @edit="startEdit" 
        @delete="deleteRecord" 
      />
      <AppFooter />
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import AppHeader from './components/AppHeader.vue'
import RecordForm from './components/RecordForm.vue'
import RecordList from './components/RecordList.vue'
import AppFooter from './components/AppFooter.vue'

const records = ref([])
const editingBook = ref(null)

onMounted(() => {
  const saved = localStorage.getItem('module7-books')
  if (saved) {
    records.value = JSON.parse(saved)
  }
})

function saveToStorage() {
  localStorage.setItem('module7-books', JSON.stringify(records.value))
}

function handleSave(bookData) {
  if (bookData.id) {
    // Update existing
    const index = records.value.findIndex(r => r.id === bookData.id)
    if (index !== -1) {
      records.value[index] = { ...bookData }
    }
    editingBook.value = null
  } else {
    // Add new — FIX: Check for duplicate Book ID
    if (records.value.some(r => r.bookId === bookData.bookId)) {
      alert('A book with this ID already exists!')
      return
    }
    const newBook = {
      id: Date.now(),
      bookId: bookData.bookId,
      title: bookData.title,
      author: bookData.author,
      category: bookData.category,
      status: bookData.status
    }
    records.value.push(newBook)
  }
  saveToStorage()
}

function startEdit(book) {
  editingBook.value = { ...book }
}

function cancelEdit() {
  editingBook.value = null
}

function deleteRecord(id) {
  records.value = records.value.filter(r => r.id !== id)
  saveToStorage()
  if (editingBook.value && editingBook.value.id === id) {
    editingBook.value = null
  }
}
</script>