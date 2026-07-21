import Typography from '@mui/material/Typography'
import { useNavigate } from 'react-router-dom'
import BookCover from './BookCover.jsx'
import { getOtherBooks } from '../data/mockData.js'

/**
 * Horizontal scrolling row of the other books in the series.
 * Tapping a card navigates to that book's detail page.
 * @param {object} props
 * @param {string} props.currentBookId id of the book being viewed
 * @param {string} [props.heading='系列其他书籍'] section heading
 */
export default function SeriesBooksRow({ currentBookId, heading = '系列其他书籍' }) {
  const navigate = useNavigate()
  const others = getOtherBooks(currentBookId)

  return (
    <section className="mt-6">
      <Typography variant="subtitle1" fontWeight={700} className="px-1">
        {heading}
      </Typography>
      <div className="no-scrollbar mt-2 flex gap-3 overflow-x-auto px-1 pb-1">
        {others.map((book) => (
          <button
            key={book.id}
            type="button"
            onClick={() => navigate(`/book/${book.id}`)}
            className="w-[112px] shrink-0 text-left active:scale-95 transition-transform"
            aria-label={`查看${book.title}`}
          >
            <BookCover cover={book.cover} title={book.title} height={120} />
            <Typography variant="caption" display="block" noWrap className="mt-1 font-medium">
              {book.title.replace('认识中国·', '')}
            </Typography>
          </button>
        ))}
      </div>
    </section>
  )
}
