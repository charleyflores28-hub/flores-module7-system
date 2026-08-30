// src/utils/bookHelpers.js

export function filterRecords(records, keyword) {
  const term = keyword.toLowerCase().trim()
  if (!term) return records
  return records.filter(record =>
    record.title.toLowerCase().includes(term) ||
    record.author.toLowerCase().includes(term) ||
    record.bookId.toLowerCase().includes(term)
  )
}

export function validateBook(form) {
  const errors = {}
  if (!form.bookId || !form.bookId.trim()) {
    errors.bookId = 'Book ID is required'
  }
  if (!form.title || !form.title.trim()) {
    errors.title = 'Title is required'
  }
  if (!form.author || !form.author.trim()) {
    errors.author = 'Author is required'
  }
  return {
    valid: Object.keys(errors).length === 0,
    errors
  }
}

export function isDuplicateId(records, bookId, excludeId = null) {
  return records.some(r => r.bookId === bookId && r.id !== excludeId)
}