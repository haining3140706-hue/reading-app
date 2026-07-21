/**
 * localStorage helpers for persisting learning progress and quiz results.
 * All access is wrapped in try/catch so private-mode browsers never crash.
 */

const PROGRESS_KEY = 'rzg_progress_v1'
const RESULT_KEY = 'rzg_quiz_result_v1'

function readJson(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}

function writeJson(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // Storage unavailable (private mode / quota) — silently ignore.
  }
}

/**
 * Get progress map: { [bookId]: number (0-100) }.
 */
export function getProgressMap() {
  return readJson(PROGRESS_KEY, {})
}

/**
 * Get a single book's progress, falling back to its mock seed value.
 * @param {string} bookId
 * @param {number} baseProgress fallback seed progress
 */
export function getBookProgress(bookId, baseProgress = 0) {
  const map = getProgressMap()
  return typeof map[bookId] === 'number' ? map[bookId] : baseProgress
}

/**
 * Persist a book's progress (clamped to 0-100).
 */
export function setBookProgress(bookId, value) {
  const map = getProgressMap()
  map[bookId] = Math.max(0, Math.min(100, Math.round(value)))
  writeJson(PROGRESS_KEY, map)
}

/**
 * Save the latest quiz result for a book.
 * result: { score, correctCount, total, answers: [{questionId, chosenIndex, correct}] }
 */
export function saveQuizResult(bookId, result) {
  const map = readJson(RESULT_KEY, {})
  map[bookId] = { ...result, finishedAt: Date.now() }
  writeJson(RESULT_KEY, map)
}

/**
 * Read the latest quiz result for a book, or null.
 */
export function getQuizResult(bookId) {
  const map = readJson(RESULT_KEY, {})
  return map[bookId] ?? null
}
