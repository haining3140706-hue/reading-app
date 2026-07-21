import { useMemo, useRef, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import Typography from '@mui/material/Typography'
import Button from '@mui/material/Button'
import Box from '@mui/material/Box'
import Chip from '@mui/material/Chip'
import PlayCircleFilledWhiteIcon from '@mui/icons-material/PlayCircleFilledWhite'
import QuizIcon from '@mui/icons-material/Quiz'
import TopBar from '../components/TopBar.jsx'
import BookCover from '../components/BookCover.jsx'
import { getBookById, getOtherBooks } from '../data/mockData.js'
import { setBookProgress } from '../utils/storage.js'

/**
 * Immersive chapter-video page (the book's home).
 * Top → bottom: current chapter video / video intro / quiz button /
 * other-chapter thumbnails (tap to switch in place) / other books' covers.
 */
export default function ChapterVideoPage() {
  const { bookId } = useParams()
  const navigate = useNavigate()
  const book = getBookById(bookId)

  // Which chapter is currently playing (default: first chapter).
  const [chapterIndex, setChapterIndex] = useState(0)
  const videoRef = useRef(null)

  const otherBooks = useMemo(() => (book ? getOtherBooks(book.id) : []), [book])

  if (!book) {
    return (
      <Box className="p-6 text-center">
        <Typography variant="body1" className="mb-4">
          没有找到这本书，可能已被移出书架。
        </Typography>
        <Button variant="contained" onClick={() => navigate('/')}>
          返回书架
        </Button>
      </Box>
    )
  }

  const chapter = book.chapters[chapterIndex] || book.chapters[0]

  const switchChapter = (index) => {
    setChapterIndex(index)
    // Smoothly bring the player back into view after switching.
    requestAnimationFrame(() => {
      videoRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    })
  }

  const handlePlay = () => {
    // Nudge progress forward as the user engages with the video.
    setBookProgress(book.id, Math.min(100, Math.max(60, (chapterIndex + 1) * 25)))
  }

  return (
    <Box className="pb-8">
      <TopBar title={book.title} showHome />

      {/* 1. Current chapter video */}
      <Box ref={videoRef} className="bg-black">
        <video
          key={chapter.id}
          src={chapter.videoUrl}
          controls
          playsInline
          preload="metadata"
          onPlay={handlePlay}
          className="block w-full aspect-video"
        />
      </Box>

      {/* 2. Video intro */}
      <Box className="px-4 pt-4">
        <Box className="flex items-center gap-2 flex-wrap">
          <Chip label={`第 ${chapterIndex + 1} 章`} size="small" color="primary" />
          <Typography variant="caption" color="text.secondary">
            {chapter.duration}
          </Typography>
        </Box>
        <Typography variant="h6" fontWeight={800} className="mt-2 font-serif-title">
          {chapter.title}
        </Typography>
        <Typography variant="body2" color="text.secondary" className="mt-1 leading-relaxed">
          {chapter.intro}
        </Typography>
      </Box>

      {/* 3. Quiz button */}
      <Box className="px-4 mt-4">
        <Button
          variant="contained"
          fullWidth
          size="large"
          startIcon={<QuizIcon />}
          onClick={() => navigate(`/book/${book.id}/quiz`)}
          sx={{ py: 1.4, fontWeight: 700, fontSize: '1rem' }}
        >
          开始答题 · 检验本章收获
        </Button>
      </Box>

      {/* 4. Other chapters (thumbnails, tap to switch in place) */}
      {book.chapters.length > 1 && (
        <Box className="mt-6">
          <Typography variant="subtitle1" fontWeight={700} className="px-4 font-serif-title">
            其他章节
          </Typography>
          <Box className="mt-2 flex gap-3 overflow-x-auto no-scrollbar px-4 pb-1">
            {book.chapters.map((c, i) => {
              const active = i === chapterIndex
              return (
                <Box
                  key={c.id}
                  role="button"
                  tabIndex={0}
                  aria-label={`播放${c.title}`}
                  onClick={() => switchChapter(i)}
                  onKeyDown={(e) => e.key === 'Enter' && switchChapter(i)}
                  className="shrink-0 w-40 cursor-pointer"
                >
                  <Box
                    className="relative rounded-lg overflow-hidden"
                    sx={{
                      aspectRatio: '16 / 9',
                      background: `linear-gradient(135deg, ${book.cover.from}, ${book.cover.to})`,
                      outline: active ? '2px solid #b13a2b' : 'none',
                      outlineOffset: 2,
                      opacity: active ? 1 : 0.85,
                    }}
                  >
                    <Box className="absolute inset-0 flex items-center justify-center text-3xl">
                      {book.cover.emoji}
                    </Box>
                    <Box className="absolute inset-0 flex items-center justify-center">
                      <PlayCircleFilledWhiteIcon sx={{ color: 'rgba(255,255,255,0.9)', fontSize: 32 }} />
                    </Box>
                    {active && (
                      <Chip
                        label="播放中"
                        size="small"
                        color="primary"
                        className="absolute left-1 top-1"
                        sx={{ height: 20, fontSize: '0.65rem' }}
                      />
                    )}
                  </Box>
                  <Typography variant="caption" fontWeight={active ? 700 : 500} className="mt-1 block leading-snug">
                    {c.title}
                  </Typography>
                  <Typography variant="caption" color="text.secondary" className="block">
                    {c.duration}
                  </Typography>
                </Box>
              )
            })}
          </Box>
        </Box>
      )}

      {/* 5. Other books in the series (tap → that book's video page) */}
      <Box className="mt-6">
        <Typography variant="subtitle1" fontWeight={700} className="px-4 font-serif-title">
          系列其他书籍
        </Typography>
        <Box className="mt-2 flex gap-3 overflow-x-auto no-scrollbar px-4 pb-1">
          {otherBooks.map((b) => (
            <Box
              key={b.id}
              role="button"
              tabIndex={0}
              aria-label={`进入${b.title}`}
              onClick={() => navigate(`/book/${b.id}`)}
              onKeyDown={(e) => e.key === 'Enter' && navigate(`/book/${b.id}`)}
              className="shrink-0 w-28 cursor-pointer"
            >
              <BookCover cover={b.cover} title={b.title} height={110} />
              <Typography variant="caption" fontWeight={600} noWrap className="mt-1 block">
                {b.title}
              </Typography>
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  )
}
