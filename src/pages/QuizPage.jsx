import { useMemo, useState } from 'react'
import Typography from '@mui/material/Typography'
import Button from '@mui/material/Button'
import LinearProgress from '@mui/material/LinearProgress'
import CheckCircleIcon from '@mui/icons-material/CheckCircle'
import CancelIcon from '@mui/icons-material/Cancel'
import { useNavigate, useParams } from 'react-router-dom'
import TopBar from '../components/TopBar.jsx'
import { getBookById } from '../data/mockData.js'
import { saveQuizResult, setBookProgress } from '../utils/storage.js'

const OPTION_LABELS = ['A', 'B', 'C', 'D']

/**
 * Quiz page: one question at a time. Tapping an option immediately
 * reveals correctness + explanation, then a "next" button appears.
 * On finish it persists the result and navigates to the result page.
 */
export default function QuizPage() {
  const { bookId } = useParams()
  const navigate = useNavigate()
  const book = getBookById(bookId)

  const [currentIndex, setCurrentIndex] = useState(0)
  const [chosenIndex, setChosenIndex] = useState(null)
  const [answers, setAnswers] = useState([])

  const questions = useMemo(() => book?.quiz ?? [], [book])

  if (!book) {
    return (
      <div className="pb-6">
        <TopBar title="答题" />
        <div className="px-4 pt-10 text-center">
          <Typography color="text.secondary">没有找到对应的题目。</Typography>
          <Button variant="contained" sx={{ mt: 3 }} onClick={() => navigate('/')}>
            返回书架
          </Button>
        </div>
      </div>
    )
  }

  const question = questions[currentIndex]
  const total = questions.length
  const answered = chosenIndex !== null
  const isLast = currentIndex === total - 1

  const handleChoose = (index) => {
    if (answered) return
    setChosenIndex(index)
    setAnswers((prev) => [
      ...prev,
      { questionId: question.id, chosenIndex: index, correct: index === question.answerIndex },
    ])
  }

  const handleNext = () => {
    if (isLast) {
      const finalAnswers = answers
      const correctCount = finalAnswers.filter((a) => a.correct).length
      const score = Math.round((correctCount / total) * 100)
      saveQuizResult(book.id, { score, correctCount, total, answers: finalAnswers })
      // Finishing a quiz counts as completing the book.
      setBookProgress(book.id, 100)
      navigate(`/book/${book.id}/result`, { replace: true })
    } else {
      setCurrentIndex((i) => i + 1)
      setChosenIndex(null)
    }
  }

  const optionStyle = (index) => {
    if (!answered) {
      return 'border-gray-200 bg-white active:border-brand'
    }
    if (index === question.answerIndex) {
      return 'border-green-500 bg-green-50'
    }
    if (index === chosenIndex) {
      return 'border-red-400 bg-red-50'
    }
    return 'border-gray-200 bg-white opacity-60'
  }

  return (
    <div className="pb-8">
      <TopBar title="随堂答题" showHome />

      {/* Progress */}
      <section className="px-4 pt-4">
        <div className="flex items-center justify-between">
          <Typography variant="body2" color="text.secondary">
            《{book.title}》
          </Typography>
          <Typography variant="body2" fontWeight={700}>
            {currentIndex + 1} / {total}
          </Typography>
        </div>
        <LinearProgress
          variant="determinate"
          value={((currentIndex + (answered ? 1 : 0)) / total) * 100}
          sx={{ mt: 1, height: 6, borderRadius: 3 }}
        />
      </section>

      {/* Question */}
      <section className="mx-4 mt-4 rounded-2xl bg-white p-4 shadow-sm">
        <Typography variant="subtitle1" fontWeight={800} sx={{ lineHeight: 1.6 }}>
          {question.question}
        </Typography>

        <div className="mt-4 flex flex-col gap-3">
          {question.options.map((option, index) => (
            <button
              key={OPTION_LABELS[index]}
              type="button"
              onClick={() => handleChoose(index)}
              disabled={answered}
              className={`flex items-center gap-3 rounded-xl border-2 px-4 py-3.5 text-left transition-colors ${optionStyle(index)}`}
            >
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gray-100 text-sm font-bold text-gray-600">
                {OPTION_LABELS[index]}
              </span>
              <span className="flex-1 text-sm font-medium text-gray-800">{option}</span>
              {answered && index === question.answerIndex && (
                <CheckCircleIcon sx={{ color: '#22c55e' }} />
              )}
              {answered && index === chosenIndex && index !== question.answerIndex && (
                <CancelIcon sx={{ color: '#ef4444' }} />
              )}
            </button>
          ))}
        </div>
      </section>

      {/* Explanation + next */}
      {answered && (
        <section className="mx-4 mt-4">
          <div
            className={`rounded-2xl p-4 ${
              chosenIndex === question.answerIndex
                ? 'bg-green-50 border border-green-200'
                : 'bg-red-50 border border-red-200'
            }`}
          >
            <Typography
              variant="subtitle2"
              fontWeight={800}
              sx={{ color: chosenIndex === question.answerIndex ? '#15803d' : '#b91c1c' }}
            >
              {chosenIndex === question.answerIndex ? '回答正确' : '回答错误'} · 正确答案：
              {OPTION_LABELS[question.answerIndex]}
            </Typography>
            <Typography variant="body2" color="text.secondary" className="mt-1.5" sx={{ lineHeight: 1.8 }}>
              {question.explanation}
            </Typography>
          </div>
          <Button
            variant="contained"
            fullWidth
            size="large"
            onClick={handleNext}
            sx={{ mt: 3, py: 1.4, fontWeight: 700 }}
          >
            {isLast ? '查看成绩' : '下一题'}
          </Button>
        </section>
      )}
    </div>
  )
}
