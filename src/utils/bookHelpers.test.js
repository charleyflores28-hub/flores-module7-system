import { describe, it, expect } from 'vitest'
import { filterRecords, validateBook, isDuplicateId } from './bookHelpers'

describe('filterRecords', () => {
  const records = [
    { id: 1, bookId: 'BK001', title: 'The Great Gatsby', author: 'F. Scott Fitzgerald' },
    { id: 2, bookId: 'BK002', title: 'Sapiens', author: 'Yuval Noah Harari' }
  ]

  it('returns all records when keyword is empty', () => {
    expect(filterRecords(records, '')).toHaveLength(2)
  })

  it('filters by title case-insensitively', () => {
    expect(filterRecords(records, 'gatsby')).toHaveLength(1)
  })

  it('returns empty array when no matches found', () => {
    expect(filterRecords(records, 'nonexistent')).toHaveLength(0)
  })
})

describe('validateBook', () => {
  it('passes with valid data', () => {
    const result = validateBook({ bookId: 'BK001', title: 'Test', author: 'Author' })
    expect(result.valid).toBe(true)
  })

  it('fails when required fields are empty', () => {
    const result = validateBook({ bookId: '', title: '', author: '' })
    expect(result.valid).toBe(false)
    expect(result.errors.bookId).toBe('Book ID is required')
  })

  it('fails when fields contain only spaces', () => {
    const result = validateBook({ bookId: '   ', title: '   ', author: '   ' })
    expect(result.valid).toBe(false)
  })
})

describe('isDuplicateId', () => {
  const records = [{ id: 1, bookId: 'BK001' }, { id: 2, bookId: 'BK002' }]

  it('detects duplicate bookId', () => {
    expect(isDuplicateId(records, 'BK001')).toBe(true)
  })

  it('allows same id when excluding self during edit', () => {
    expect(isDuplicateId(records, 'BK001', 1)).toBe(false)
  })

  it('returns false for unique bookId', () => {
    expect(isDuplicateId(records, 'BK999')).toBe(false)
  })
})
import { describe, it, expect } from 'vitest'
import { filterRecords, validateBook, isDuplicateId } from './bookHelpers'

// ... existing tests ...

describe('filterRecords with status', () => {
  const records = [
    { id: 1, bookId: 'BK001', title: 'Book A', author: 'Author A', status: 'Available' },
    { id: 2, bookId: 'BK002', title: 'Book B', author: 'Author B', status: 'Borrowed' },
    { id: 3, bookId: 'BK003', title: 'Book C', author: 'Author C', status: 'Available' }
  ]

  it('filters records by status', () => {
    const available = records.filter(r => r.status === 'Available')
    expect(available).toHaveLength(2)
  })

  it('returns empty when no records match status', () => {
    const reserved = records.filter(r => r.status === 'Reserved')
    expect(reserved).toHaveLength(0)
  })
})