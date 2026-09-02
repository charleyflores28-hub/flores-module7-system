<template>
  <div class="bg-white rounded-xl shadow-md overflow-hidden">
    <div class="overflow-x-auto">
      <table class="w-full text-left">
        <thead class="bg-gray-100 text-gray-700 text-sm uppercase">
          <tr>
            <th class="px-6 py-3 font-semibold">Book ID</th>
            <th class="px-6 py-3 font-semibold">Title</th>
            <th class="px-6 py-3 font-semibold">Author</th>
            <th class="px-6 py-3 font-semibold">Category</th>
            <th class="px-6 py-3 font-semibold">Status</th>
            <th class="px-6 py-3 font-semibold text-center">Actions</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-gray-100 text-sm">
          <tr v-for="book in records" :key="book.id" class="hover:bg-gray-50 transition">
            <td class="px-6 py-4 font-mono text-gray-600">{{ book.bookId }}</td>
            <td class="px-6 py-4 font-medium text-gray-800">{{ book.title }}</td>
            <td class="px-6 py-4 text-gray-600">{{ book.author }}</td>
            <td class="px-6 py-4 text-gray-600">{{ book.category }}</td>
            <td class="px-6 py-4">
              <span :class="statusClass(book.status)" class="px-2 py-1 rounded-full text-xs font-semibold">
                {{ book.status }}
              </span>
            </td>
            <td class="px-6 py-4 text-center">
              <button @click="$emit('edit', book)" class="text-blue-600 hover:text-blue-800 mr-3" title="Edit">✏️</button>
              <button @click="confirmDelete(book)" class="text-red-500 hover:text-red-700" title="Delete">🗑️</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <div v-if="records.length === 0" class="text-center py-12 text-gray-400">
      <p class="text-4xl mb-2">📭</p>
      <p>No books found matching your filters.</p>
    </div>
  </div>
</template>

<script setup>
defineProps(['records'])
const emit = defineEmits(['edit', 'delete'])

function statusClass(status) {
  if (status === 'Available') return 'bg-green-100 text-green-700'
  if (status === 'Borrowed') return 'bg-red-100 text-red-700'
  return 'bg-yellow-100 text-yellow-700'
}

function confirmDelete(book) {
  if (confirm(`Are you sure you want to delete "${book.title}"?`)) {
    emit('delete', book.id)
  }
}
</script>