import Typography from '@mui/material/Typography'
import Button from '@mui/material/Button'
import LinearProgress from '@mui/material/LinearProgress'
import List from '@mui/material/List'
import ListItem from '@mui/material/ListItem'
import ListItemText from '@mui/material/ListItemText'
import PlayCircleFilledWhiteIcon from '@mui/icons-material/PlayCircleFilledWhite'
import QuizIcon from '@mui/icons-material/Quiz'
import { useNavigate, useParams } from 'react-router-dom'
import TopBar from '../components/TopBar.jsx'
import BookCover from '../components/BookCover.jsx'
import SeriesBooksRow from '../components/SeriesBooksRow.jsx'
import { getBookById } from '../data/mockData.js'
import { getBookProgress } from '../utils/storage.js'

/**
 * Book detail page: intro, chapter catalog, the two core entries
 * (watch video / start quiz) and a horizontal series-books row.
 */
export default function BookDetailPage() {
  const { bookId } = useParams()
  const navigate = useNavigate()
  const book = getBookById(bookId)

  if (!book) {
    return (
      <div className="pb-6">
        <TopBar title="书籍不存在" />
        <div className="px-4 pt-10 text-center">
          <Typography color="text.secondary">没有找到这本书，返回书架看看吧。</Typography>
          <Button variant="contained" sx={{ mt: 3 }} onClick={() => navigate('/')}>
            返回书架
          </Button>
        </div>
      </div>
    )
  }

  const progress = getBookProgress(book.id, book.baseProgress)

  return (
    <div className="pb-8">
      <TopBar title={book.title} showHome />

      {/* Book header */}
      <section className="flex gap-4 px-4 pt-4">
        <div className="w-[120px] shrink-0">
          <BookCover cover={book.cover} title={book.title} height={160} />
        </div>
        <div className="min-w-0 flex-1">
          <Typography variant="h6" fontWeight={800} sx={{ lineHeight: 1.3 }}>
            {book.title}
          </Typography>
          <Typography variant="body2" color="text.secondary" className="mt-1">
            {book.subtitle}
          </Typography>
          <div className="mt-3">
            <div className="flex items-center justify-between">
              <Typography variant="caption" color="text.secondary">
                学习进度
              </Typography>
              <Typography variant="caption" fontWeight={700} color="primary">
                {progress}%
              </Typography>
            </div>
            <LinearProgress
              variant="determinate"
              value={progress}
              sx={{ mt: 0.5, height: 6, borderRadius: 3 }}
            />
          </div>
        </div>
      </section>

      {/* Description */}
      <section className="px-4 pt-4">
        <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.8 }}>
          {book.description}
        </Typography>
      </section>

      {/* Core entries */}
      <section className="flex gap-3 px-4 pt-4">
        <Button
          variant="contained"
          size="large"
          fullWidth
          startIcon={<PlayCircleFilledWhiteIcon />}
          onClick={() => navigate(`/book/${book.id}/video`)}
          sx={{ py: 1.4, fontWeight: 700 }}
        >
          观看视频
        </Button>
        <Button
          variant="outlined"
          size="large"
          fullWidth
          startIcon={<QuizIcon />}
          onClick={() => navigate(`/book/${book.id}/quiz`)}
          sx={{ py: 1.4, fontWeight: 700, bgcolor: 'background.paper' }}
        >
          开始答题
        </Button>
      </section>

      {/* Chapter catalog */}
      <section className="px-4 pt-5">
        <Typography variant="subtitle1" fontWeight={700}>
          章节目录
        </Typography>
        <List className="mt-1 rounded-2xl bg-white shadow-sm" disablePadding>
          {book.chapters.map((chapter, index) => (
            <ListItem
              key={chapter.id}
              divider={index < book.chapters.length - 1}
              sx={{ py: 1.4 }}
            >
              <ListItemText
                primary={chapter.title}
                primaryTypographyProps={{ variant: 'body2', fontWeight: 600 }}
              />
              <Typography variant="caption" color="text.secondary">
                {chapter.duration}
              </Typography>
            </ListItem>
          ))}
        </List>
      </section>

      {/* Other books in the series */}
      <div className="px-3">
        <SeriesBooksRow currentBookId={book.id} />
      </div>
    </div>
  )
}
