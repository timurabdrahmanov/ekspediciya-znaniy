import { useState } from 'react'

function QuizPlayer({ quiz, onFinish, onClose }) {
  const [step, setStep] = useState(0)
  const [selected, setSelected] = useState(null)
  const [correctCount, setCorrectCount] = useState(0)
  const [finished, setFinished] = useState(false)

  const question = quiz.questions[step]
  const isLast = step === quiz.questions.length - 1

  function pickOption(idx) {
    if (selected !== null) return
    setSelected(idx)
    const isCorrect = idx === question.correctIndex
    if (isCorrect) setCorrectCount((c) => c + 1)
  }

  function next() {
    if (isLast) {
      const finalCorrect = correctCount
      const percent = Math.round((finalCorrect / quiz.questions.length) * 100)
      setFinished(true)
      onFinish({ correct: finalCorrect, total: quiz.questions.length, percent })
    } else {
      setStep((s) => s + 1)
      setSelected(null)
    }
  }

  if (finished) {
    const percent = Math.round((correctCount / quiz.questions.length) * 100)
    return (
      <div className="quiz-modal">
        <div className="quiz-result">
          <h2>{percent === 100 ? '🏆 Идеально!' : percent >= 60 ? '🎉 Отлично!' : '🚀 Хорошая попытка!'}</h2>
          <p className="quiz-result-score">
            {correctCount} из {quiz.questions.length} правильно ({percent}%)
          </p>
          <button className="btn-primary" onClick={onClose}>
            Готово
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="quiz-modal">
      <div className="quiz-player">
        <div className="quiz-progress">
          Вопрос {step + 1} из {quiz.questions.length}
        </div>
        <h3 className="quiz-question">{question.text}</h3>
        <div className="quiz-options">
          {question.options.map((opt, idx) => {
            let cls = 'quiz-option'
            if (selected !== null) {
              if (idx === question.correctIndex) cls += ' quiz-option-correct'
              else if (idx === selected) cls += ' quiz-option-wrong'
            }
            return (
              <button key={idx} className={cls} onClick={() => pickOption(idx)} disabled={selected !== null}>
                {opt}
              </button>
            )
          })}
        </div>
        {selected !== null && (
          <button className="btn-primary" onClick={next}>
            {isLast ? 'Завершить' : 'Дальше'}
          </button>
        )}
        <button className="btn-link" onClick={onClose}>
          Прервать
        </button>
      </div>
    </div>
  )
}

export default function QuizzesTab({ child, quizzes, onCompleteQuiz }) {
  const [activeQuiz, setActiveQuiz] = useState(null)

  const bySubject = quizzes.reduce((acc, q) => {
    acc[q.subject] = acc[q.subject] || []
    acc[q.subject].push(q)
    return acc
  }, {})

  return (
    <div className="tab-content">
      <h2>🧩 Квизы</h2>
      {Object.entries(bySubject).map(([subject, list]) => (
        <section className="panel" key={subject}>
          <h3 className="subject-heading">{subject}</h3>
          <div className="quiz-card-grid">
            {list.map((q) => {
              const best = child.quizResults?.[q.id]?.percent
              return (
                <button key={q.id} className="quiz-card" onClick={() => setActiveQuiz(q)}>
                  <span className="quiz-card-name">{q.name}</span>
                  <span className="quiz-card-meta">{q.questions.length} вопросов</span>
                  {best !== undefined ? (
                    <span className="quiz-card-best">Лучший результат: {best}%</span>
                  ) : (
                    <span className="quiz-card-best quiz-card-best-empty">Ещё не пройден</span>
                  )}
                </button>
              )
            })}
          </div>
        </section>
      ))}

      {activeQuiz && (
        <QuizPlayer
          quiz={activeQuiz}
          onFinish={(result) => onCompleteQuiz(activeQuiz, result)}
          onClose={() => setActiveQuiz(null)}
        />
      )}
    </div>
  )
}
