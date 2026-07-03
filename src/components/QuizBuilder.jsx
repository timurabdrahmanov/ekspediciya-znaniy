import { useState } from 'react'
import { SUBJECTS } from '../data/seed'

let idCounter = 4000

function emptyQuestion() {
  return {
    id: `qq-${idCounter++}`,
    text: '',
    options: ['', '', '', ''],
    correctIndex: 0,
  }
}

export default function QuizBuilder({ data, updateData }) {
  const [subject, setSubject] = useState(SUBJECTS[0])
  const [name, setName] = useState('')
  const [questions, setQuestions] = useState([emptyQuestion()])

  function updateQuestionText(qIdx, text) {
    setQuestions((qs) => qs.map((q, i) => (i === qIdx ? { ...q, text } : q)))
  }

  function updateOption(qIdx, oIdx, value) {
    setQuestions((qs) =>
      qs.map((q, i) =>
        i === qIdx ? { ...q, options: q.options.map((o, j) => (j === oIdx ? value : o)) } : q,
      ),
    )
  }

  function updateCorrect(qIdx, oIdx) {
    setQuestions((qs) => qs.map((q, i) => (i === qIdx ? { ...q, correctIndex: oIdx } : q)))
  }

  function addQuestion() {
    if (questions.length >= 5) return
    setQuestions((qs) => [...qs, emptyQuestion()])
  }

  function removeQuestion(qIdx) {
    if (questions.length <= 2) return
    setQuestions((qs) => qs.filter((_, i) => i !== qIdx))
  }

  function saveQuiz() {
    if (!name.trim()) return
    const valid = questions.every((q) => q.text.trim() && q.options.every((o) => o.trim()))
    if (!valid || questions.length < 2) {
      alert('Заполните текст вопроса и все 4 варианта для каждого вопроса (минимум 2 вопроса).')
      return
    }
    updateData((prev) => ({
      ...prev,
      quizzes: [
        ...prev.quizzes,
        {
          id: `quiz-${idCounter++}`,
          subject,
          name: name.trim(),
          questions: questions.map((q) => ({ ...q, text: q.text.trim(), options: q.options.map((o) => o.trim()) })),
        },
      ],
    }))
    setName('')
    setQuestions([emptyQuestion()])
  }

  function removeQuiz(id) {
    updateData((prev) => ({ ...prev, quizzes: prev.quizzes.filter((q) => q.id !== id) }))
  }

  return (
    <div className="tab-content">
      <h2>🧩 Конструктор квизов</h2>
      <section className="panel">
        <h3>Новый квиз</h3>
        <div className="form-row form-row-wrap">
          <select value={subject} onChange={(e) => setSubject(e.target.value)}>
            {SUBJECTS.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
          <input type="text" placeholder="Название квиза" value={name} onChange={(e) => setName(e.target.value)} />
        </div>

        {questions.map((q, qIdx) => (
          <div className="quiz-builder-question" key={q.id}>
            <div className="form-row">
              <input
                type="text"
                placeholder={`Вопрос ${qIdx + 1}`}
                value={q.text}
                onChange={(e) => updateQuestionText(qIdx, e.target.value)}
              />
              {questions.length > 2 && (
                <button className="btn-danger" onClick={() => removeQuestion(qIdx)}>
                  Убрать вопрос
                </button>
              )}
            </div>
            <div className="quiz-builder-options">
              {q.options.map((opt, oIdx) => (
                <div className="quiz-builder-option-row" key={oIdx}>
                  <input
                    type="radio"
                    name={`correct-${q.id}`}
                    checked={q.correctIndex === oIdx}
                    onChange={() => updateCorrect(qIdx, oIdx)}
                    title="Правильный ответ"
                  />
                  <input
                    type="text"
                    placeholder={`Вариант ${oIdx + 1}`}
                    value={opt}
                    onChange={(e) => updateOption(qIdx, oIdx, e.target.value)}
                  />
                </div>
              ))}
            </div>
          </div>
        ))}

        <div className="form-row">
          <button className="btn-secondary" onClick={addQuestion} disabled={questions.length >= 5}>
            + Добавить вопрос ({questions.length}/5)
          </button>
          <button className="btn-primary" onClick={saveQuiz}>
            Сохранить квиз
          </button>
        </div>
      </section>

      <section className="panel">
        <h3>Существующие квизы</h3>
        <ul className="editor-list">
          {data.quizzes.map((q) => (
            <li key={q.id} className="editor-list-item">
              <span>
                [{q.subject}] {q.name} — {q.questions.length} вопросов
              </span>
              <button className="btn-danger" onClick={() => removeQuiz(q.id)}>
                Удалить
              </button>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
