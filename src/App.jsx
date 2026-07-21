import { Routes, Route, Navigate } from 'react-router-dom'
import BookshelfPage from './pages/BookshelfPage.jsx'
import BookDetailPage from './pages/BookDetailPage.jsx'
import VideoPage from './pages/VideoPage.jsx'
import QuizPage from './pages/QuizPage.jsx'
import QuizResultPage from './pages/QuizResultPage.jsx'

/**
 * Root application component.
 * Wraps all routes inside the 480px mobile shell.
 */
export default function App() {
  return (
    <div className="app-shell">
      <Routes>
        <Route path="/" element={<BookshelfPage />} />
        <Route path="/book/:bookId" element={<BookDetailPage />} />
        <Route path="/book/:bookId/video" element={<VideoPage />} />
        <Route path="/book/:bookId/quiz" element={<QuizPage />} />
        <Route path="/book/:bookId/result" element={<QuizResultPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  )
}
