<template>
  <div class="bg-white rounded-xl shadow-md p-6 mb-6">
    <h2 class="text-lg font-semibold text-gray-800 mb-4">
      {{ editingId ? '✏️ Edit Book' : '➕ Add New Book' }}
    </h2>
    
    <form @submit.prevent="handleSubmit" class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1">Book ID *</label>
        <input 
          v-model="form.bookId" 
          type="text" 
          placeholder="e.g. BK001"
          class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
        />
        <p v-if="errors.bookId" class="text-red-500 text-xs mt-1">{{ errors.bookId }}</p>
      </div>

      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1">Title *</label>
        <input 
          v-model="form.title" 
          type="text" 
          placeholder="e.g. The Great Gatsby"
          class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
        />
        <p v-if="errors.title" class="text-red-500 text-xs mt-1">{{ errors.title }}</p>
      </div>

      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1">Author *</label>
        <input 
          v-model="form.author" 
          type="text" 
          placeholder="e.g. F. Scott Fitzgerald"
          class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
        />
        <p v-if="errors.author" class="text-red-500 text-xs mt-1">{{ errors.author }}</p>
      </div>

      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1">Category</label>
        <select v-model="form.category" class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none">
          <option>Fiction</option>
          <option>Non-Fiction</option>
          <option>Science</option>
          <option>History</option>
        </select>
      </div>

      <div class="md:col-span-2">
        <label class="block text-sm font-medium text-gray-700 mb-1">Status</label>
        <select v-model="form.status" class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none">
          <option>Available</option>
          <option>Borrowed</option>
          <option>Reserved</option>
        </select>
      </div>

      <div class="md:col-span-2 flex gap-3">
        <button type="submit" class="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium transition shadow-sm">
          {{ editingId ? '✏️ Update Book' : '💾 Save Book' }}
        </button>
        <button 
          v-if="editingId" 
          type="button" 
          @click="cancelEdit"
          class="bg-gray-400 hover:bg-gray-500 text-white px-6 py-2 rounded-lg font-medium transition shadow-sm"
        >
          ❌ Cancel
        </button>
      </div>
    </form>

    <div v-if="feedback" :class="feedbackClass" class="mt-4 px-4 py-3 rounded-lg text-sm font-medium">
      {{ feedback }}
    </div>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'

const props = defineProps(['editingBook'])
const emit = defineEmits(['save', 'cancel'])

const editingId = ref(null)
const feedback = ref('')
const feedbackClass = ref('')

const form = ref({
  bookId: '',
  title: '',
  author: '',
  category: 'Fiction',
  status: 'Available'
})

const errors = ref({
  bookId: '',
  title: '',
  author: ''
})

// Watch for edit mode
watch(() => props.editingBook, (book) => {
  if (book) {
    editingId.value = book.id
    form.value = { ...book }
  }
})

function validate() {
  let valid = true
  errors.value = { bookId: '', title: '', author: '' }
  
  if (!form.value.bookId.trim()) {
    errors.value.bookId = 'Book ID is required'
    valid = false
  }
  if (!form.value.title.trim()) {
    errors.value.title = 'Title is required'
    valid = false
  }
  if (!form.value.author.trim()) {
    errors.value.author = 'Author is required'
    valid = false
  }
  return valid
}

function handleSubmit() {
  if (!validate()) return
  
  emit('save', { ...form.value, id: editingId.value })
  showFeedback(editingId.value ? '✅ Book updated!' : '✅ Book added!', 'success')
  
  if (!editingId.value) {
    form.value = { bookId: '', title: '', author: '', category: 'Fiction', status: 'Available' }
  }
}

function cancelEdit() {
  editingId.value = null
  form.value = { bookId: '', title: '', author: '', category: 'Fiction', status: 'Available' }
  errors.value = { bookId: '', title: '', author: '' }
  emit('cancel')
}

function showFeedback(msg, type) {
  feedback.value = msg
  feedbackClass.value = type === 'success' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
  setTimeout(() => feedback.value = '', 3000)
}
</script>