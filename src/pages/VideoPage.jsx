import Typography from '@mui/material/Typography'
import Button from '@mui/material/Button'
import QuizIcon from '@mui/icons-material/Quiz'
import PlayCircleOutlineIcon from '@mui/icons-material/PlayCircleOutline'
import { useNavigate, useParams } from 'react-router-dom'
import TopBar from '../components/TopBar.jsx'
import BookCover from '../components/BookCover.jsx'
import { getBookById, getOtherBooks } from '../data/mockData.js'
import { setBookProgress } from '../utils/storage.js'

/**
 * Video playback page: HTML5 video player, the companion quiz entry,
 * and a "related book videos" recommendation row that jumps to other
 * books' video pages. Watching a video bumps progress to at least 60%.
 */
export default function VideoPage() {
  const { bookId } = useParams()
  const navigate = useNavigate()
  const book = getBookById(bookId)

  if (!book) {
    return (
      <div className="pb-6">
        <TopBar title="视频不存在" />
        <div className="px-4 pt-10 text-center">
          <Typography color="text.secondary">没有找到对应的视频。</Typography>
          <Button variant="contained" sx={{ mt: 3 }} onClick={() => navigate('/')}>
            返回书架
          </Button>
        </div>
      </div>
    )
  }

  const others = getOtherBooks(book.id)

  const handlePlay = () => {
    // Mark "video watched" → progress floor of 60%.
    setBookProgress(book.id, 60)
  }

  return (
    <div className="pb-8">
      <TopBar title="观看视频" showHome />

      {/* Player */}
      <section className="bg-black">
        <video
          src={book.video.url}
          controls
          playsInline
          preload="metadata"
          onPlay={handlePlay}
          style={{ width: '100%', maxHeight: 260, display: 'block' }}
        >
          您的浏览器不支持视频播放。
        </video>
      </section>

      <section className="px-4 pt-4">
        <Typography variant="subtitle1" fontWeight={800}>
          {book.video.title}
        </Typography>
        <Typography variant="caption" color="text.secondary">
          配套《{book.title}》 · {book.video.durationHint}
        </Typography>
      </section>

      {/* Companion quiz entry */}
      <section className="mx-4 mt-4 rounded-2xl bg-white p-4 shadow-sm">
        <Typography variant="subtitle2" fontWeight={700}>
          随堂答题
        </Typography>
        <Typography variant="body2" color="text.secondary" className="mt-1">
          看完视频来练练手，共 {book.quiz.length} 道单选题，答完立即出分。
        </Typography>
        <Button
          variant="contained"
          fullWidth
          size="large"
          startIcon={<QuizIcon />}
          onClick={() => navigate(`/book/${book.id}/quiz`)}
          sx={{ mt: 2, py: 1.2, fontWeight: 700 }}
        >
          开始随堂答题
        </Button>
      </section>

      {/* Related book videos */}
      <section className="mt-6">
        <Typography variant="subtitle1" fontWeight={700} className="px-4">
          相关书籍视频
        </Typography>
        <div className="no-scrollbar mt-2 flex gap-3 overflow-x-auto px-4 pb-1">
          {others.map((other) => (
            <button
              key={other.id}
              type="button"
              onClick={() => navigate(`/book/${other.id}/video`)}
              className="w-[150px] shrink-0 rounded-2xl bg-white p-2 text-left shadow-sm active:scale-95 transition-transform"
              aria-label={`观看${other.title}的视频`}
            >
              <div className="relative">
                <BookCover cover={other.cover} title={other.title} height={90} />
                <PlayCircleOutlineIcon
                  sx={{
                    position: 'absolute',
                    right: 6,
                    bottom: 6,
                    color: 'rgba(255,255,255,0.95)',
                    fontSize: 26,
                  }}
                />
              </div>
              <Typography variant="caption" display="block" noWrap className="mt-1.5 font-semibold">
                {other.title}
              </Typography>
              <Typography variant="caption" color="text.secondary" display="block" noWrap>
                {other.video.durationHint}
              </Typography>
            </button>
          ))}
        </div>
      </section>
    </div>
  )
}
