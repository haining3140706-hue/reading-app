import Typography from '@mui/material/Typography'
import Button from '@mui/material/Button'
import ReplayIcon from '@mui/icons-material/Replay'
import MenuBookIcon from '@mui/icons-material/MenuBook'
import CancelIcon from '@mui/icons-material/Cancel'
import { useNavigate, useParams } from 'react-router-dom'
import TopBar from '../components/TopBar.jsx'
import SeriesBooksRow from '../components/SeriesBooksRow.jsx'
import { getBookById } from '../data/mockData.js'
import { getQuizResult } from '../utils/storage.js'

/**
 * Quiz result page: score, correct count, wrong-answer review,
 * retry / back-to-book actions, and a jump to other series books.
 */
export default function QuizResultPage() {
  const { bookId } = useParams()
  const navigate = useNavigate()
  const book = getBookById(bookId)
  const result = getQuizResult(bookId)

  if (!book) {
    return (
      <div className="pb-6">
        <TopBar title="成绩" />
        <div className="px-4 pt-10 text-center">
          <Typography color="text.secondary">没有找到这本书。</Typography>
          <Button variant="contained" sx={{ mt: 3 }} onClick={() => navigate('/')}>
            返回书架
          </Button>
        </div>
      </div>
    )
  }

  if (!result) {
    // Direct visit without taking the quiz — guide the user to start it.
    return (
      <div className="pb-6">
        <TopBar title="答题成绩" showHome />
        <div className="px-4 pt-10 text-center">
          <Typography color="text.secondary">还没有答题记录，先去答一套题吧。</Typography>
          <Button
            variant="contained"
            sx={{ mt: 3 }}
            onClick={() => navigate(`/book/${book.id}/quiz`)}
          >
            开始答题
          </Button>
        </div>
      </div>
    )
  }

  const wrongAnswers = result.answers.filter((a) => !a.correct)
  const wrongQuestions = wrongAnswers
    .map((a) => {
      const q = book.quiz.find((item) => item.id === a.questionId)
      return q ? { ...q, chosenIndex: a.chosenIndex } : null
    })
    .filter(Boolean)

  const scoreColor = result.score >= 80 ? '#15803d' : result.score >= 60 ? '#b45309' : '#b91c1c'

  return (
    <div className="pb-8">
      <TopBar title="答题成绩" showHome />

      {/* Score card */}
      <section className="mx-4 mt-4 rounded-2xl bg-white p-6 text-center shadow-sm">
        <Typography variant="body2" color="text.secondary">
          《{book.title}》随堂答题
        </Typography>
        <Typography variant="h2" fontWeight={800} sx={{ color: scoreColor, mt: 1 }}>
          {result.score}
          <span className="text-xl font-bold"> 分</span>
        </Typography>
        <Typography variant="body2" color="text.secondary" className="mt-2">
          共 {result.total} 题 · 答对 {result.correctCount} 题 · 答错{' '}
          {result.total - result.correctCount} 题
        </Typography>

        <div className="mt-5 flex gap-3">
          <Button
            variant="outlined"
            fullWidth
            startIcon={<ReplayIcon />}
            onClick={() => navigate(`/book/${book.id}/quiz`, { replace: true })}
            sx={{ py: 1.2, fontWeight: 700 }}
          >
            重新答题
          </Button>
          <Button
            variant="contained"
            fullWidth
            startIcon={<MenuBookIcon />}
            onClick={() => navigate(`/book/${book.id}`)}
            sx={{ py: 1.2, fontWeight: 700 }}
          >
            返回书籍
          </Button>
        </div>
      </section>

      {/* Wrong-answer review */}
      <section className="mx-4 mt-5">
        <Typography variant="subtitle1" fontWeight={700}>
          错题回顾
        </Typography>
        {wrongQuestions.length === 0 ? (
          <div className="mt-2 rounded-2xl bg-green-50 border border-green-200 p-4">
            <Typography variant="body2" sx={{ color: '#15803d' }} fontWeight={600}>
              全部答对，太棒了！
            </Typography>
          </div>
        ) : (
          <div className="mt-2 flex flex-col gap-3">
            {wrongQuestions.map((q) => (
              <div key={q.id} className="rounded-2xl bg-white p-4 shadow-sm">
                <Typography variant="body2" fontWeight={700} sx={{ lineHeight: 1.6 }}>
                  {q.question}
                </Typography>
                <div className="mt-2 flex items-center gap-1.5 text-sm">
                  <CancelIcon sx={{ fontSize: 16, color: '#ef4444' }} />
                  <Typography variant="caption" sx={{ color: '#b91c1c' }}>
                    你的选择：{q.options[q.chosenIndex]}
                  </Typography>
                </div>
                <Typography variant="caption" sx={{ color: '#15803d' }} display="block" className="mt-1">
                  正确答案：{q.options[q.answerIndex]}
                </Typography>
                <Typography variant="caption" color="text.secondary" display="block" className="mt-1" sx={{ lineHeight: 1.7 }}>
                  {q.explanation}
                </Typography>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Jump to other books */}
      <div className="px-3">
        <SeriesBooksRow currentBookId={book.id} heading="去其他书看看" />
      </div>
    </div>
  )
}
