import Typography from '@mui/material/Typography'
import LinearProgress from '@mui/material/LinearProgress'
import { useNavigate } from 'react-router-dom'
import TopBar from '../components/TopBar.jsx'
import BookCover from '../components/BookCover.jsx'
import { books } from '../data/mockData.js'
import { getBookProgress } from '../utils/storage.js'

/**
 * Bookshelf / home page: grid of the 6 《认识中国》 series books
 * with cover, intro and learning progress.
 */
export default function BookshelfPage() {
  const navigate = useNavigate()

  return (
    <div className="pb-6">
      <TopBar title="认识中国 · 系列丛书" showBack={false} />

      <header className="px-4 pt-4 pb-2">
        <Typography variant="h6" fontWeight={800}>
          我的书架
        </Typography>
        <Typography variant="body2" color="text.secondary" className="mt-0.5">
          每本书都配有讲解视频与随堂答题，边读边学。
        </Typography>
      </header>

      <main className="grid grid-cols-2 gap-3 px-4 pt-2">
        {books.map((book) => {
          const progress = getBookProgress(book.id, book.baseProgress)
          return (
            <button
              key={book.id}
              type="button"
              onClick={() => navigate(`/book/${book.id}`)}
              className="rounded-2xl bg-white p-3 text-left shadow-sm active:scale-[0.97] transition-transform"
              aria-label={`进入${book.title}`}
            >
              <BookCover cover={book.cover} title={book.title} height={140} />
              <Typography variant="subtitle2" fontWeight={700} noWrap className="mt-2 font-serif-title">
                {book.title}
              </Typography>
              <Typography
                variant="caption"
                color="text.secondary"
                sx={{
                  display: '-webkit-box',
                  WebkitLineClamp: 2,
                  WebkitBoxOrient: 'vertical',
                  overflow: 'hidden',
                  minHeight: 32,
                  mt: 0.5,
                }}
              >
                {book.description}
              </Typography>
              <div className="mt-2 flex items-center gap-2">
                <LinearProgress
                  variant="determinate"
                  value={progress}
                  sx={{ flexGrow: 1, height: 6, borderRadius: 3 }}
                />
                <Typography variant="caption" color="text.secondary">
                  {progress}%
                </Typography>
              </div>
            </button>
          )
        })}
      </main>
    </div>
  )
}
