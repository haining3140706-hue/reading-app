import { Routes, Route, Navigate } from 'react-router-dom'
import BookshelfPage from './pages/BookshelfPage.jsx'
import ChapterVideoPage from './pages/ChapterVideoPage.jsx'
import QuizPage from './pages/QuizPage.jsx'
import QuizResultPage from './pages/QuizResultPage.jsx'

/**
 * Root application component.
 * Wraps all routes inside the 480px mobile shell.
 *
 * /book/:bookId is the book's home — an immersive chapter-video page.
 * Legacy /book/:bookId/video redirects there for backward compatibility.
 */
export default function App() {
  return (
    <div className="app-shell">
      <Routes>
        <Route path="/" element={<BookshelfPage />} />
        <Route path="/book/:bookId" element={<ChapterVideoPage />} />
        <Route path="/book/:bookId/video" element={<Navigate to="/book/:bookId" replace />} />
        <Route path="/book/:bookId/quiz" element={<QuizPage />} />
        <Route path="/book/:bookId/result" element={<QuizResultPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  )
}
