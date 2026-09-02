<template>
  <div class="min-h-screen bg-gray-50 p-4">
    <div class="max-w-4xl mx-auto">
      <AppHeader />
      <RecordForm 
        :editingBook="editingBook" 
        @save="handleSave" 
        @cancel="cancelEdit" 
      />
      
      <!-- NEW: Status Filter -->
      <div class="bg-white rounded-xl shadow-md p-4 mb-6 flex flex-col sm:flex-row justify-between items-center gap-4">
        <div class="relative w-full sm:w-80">
          <span class="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">🔍</span>
          <input 
            v-model="searchTerm" 
            type="text" 
            placeholder="Search by title, author, or ID..."
            class="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>
        <div class="flex items-center gap-3">
          <label class="text-sm text-gray-600 font-medium">Filter by Status:</label>
          <select v-model="statusFilter" class="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm">
            <option value="All">All</option>
            <option value="Available">Available</option>
            <option value="Borrowed">Borrowed</option>
            <option value="Reserved">Reserved</option>
          </select>
        </div>
        <div class="text-sm text-gray-600">
          📊 Showing: <span class="font-bold text-blue-600 text-lg">{{ filteredRecords.length }}</span> of {{ records.length }}
        </div>
      </div>

      <RecordList 
        :records="filteredRecords" 
        @edit="startEdit" 
        @delete="deleteRecord" 
      />
      <AppFooter />
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import AppHeader from './components/AppHeader.vue'
import RecordForm from './components/RecordForm.vue'
import RecordList from './components/RecordList.vue'
import AppFooter from './components/AppFooter.vue'

const records = ref([])
const editingBook = ref(null)
const searchTerm = ref('')
const statusFilter = ref('All') // NEW: Status filter state

onMounted(() => {
  const saved = localStorage.getItem('module7-books')
  if (saved) {
    records.value = JSON.parse(saved)
  }
})

function saveToStorage() {
  localStorage.setItem('module7-books', JSON.stringify(records.value))
}

// NEW: Computed filtered records
const filteredRecords = computed(() => {
  let result = records.value

  // Status filter
  if (statusFilter.value !== 'All') {
    result = result.filter(r => r.status === statusFilter.value)
  }

  // Search filter
  const keyword = searchTerm.value.toLowerCase().trim()
  if (keyword) {
    result = result.filter(r => 
      r.title.toLowerCase().includes(keyword) ||
      r.author.toLowerCase().includes(keyword) ||
      r.bookId.toLowerCase().includes(keyword)
    )
  }

  return result
})

function handleSave(bookData) {
  if (bookData.id) {
    const index = records.value.findIndex(r => r.id === bookData.id)
    if (index !== -1) {
      records.value[index] = { ...bookData }
    }
    editingBook.value = null
  } else {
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