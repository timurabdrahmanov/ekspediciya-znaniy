import { useState } from 'react'
import { SUBJECTS } from '../data/seed'

let idCounter = 2000

export default function HomeworkEditor({ data, updateData }) {
  const [childId, setChildId] = useState('child1')
  const [subject, setSubject] = useState(SUBJECTS[0])
  const [title, setTitle] = useState('')
  const [dueDate, setDueDate] = useState(new Date().toISOString().slice(0, 10))

  function addHomework() {
    if (!title.trim()) return
    updateData((prev) => ({
      ...prev,
      homework: [
        ...prev.homework,
        { id: `hw-${idCounter++}`, childId, subject, title: title.trim(), dueDate },
      ],
    }))
    setTitle('')
  }

  function removeHomework(id) {
    updateData((prev) => ({
      ...prev,
      homework: prev.homework.filter((h) => h.id !== id),
    }))
  }

  return (
    <div className="tab-content">
      <h2>📝 Домашние задания</h2>
      <section className="panel">
        <h3>Добавить задание</h3>
        <div className="form-row form-row-wrap">
          <select value={childId} onChange={(e) => setChildId(e.target.value)}>
            {Object.values(data.children).map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
          <select value={subject} onChange={(e) => setSubject(e.target.value)}>
            {SUBJECTS.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
          <input
            type="text"
            placeholder="Название задания"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <input type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} />
          <button className="btn-primary" onClick={addHomework}>
            Добавить
          </button>
        </div>
      </section>

      {Object.values(data.children).map((c) => (
        <section className="panel" key={c.id}>
          <h3>
            {c.avatar} {c.name}
          </h3>
          <ul className="editor-list">
            {data.homework
              .filter((h) => h.childId === c.id)
              .map((h) => {
                const done = c.homeworkStatus && c.homeworkStatus[h.id]
                return (
                  <li key={h.id} className="editor-list-item">
                    <span>
                      [{h.subject}] {h.title} — до {h.dueDate} {done ? '✅' : ''}
                    </span>
                    <button className="btn-danger" onClick={() => removeHomework(h.id)}>
                      Удалить
                    </button>
                  </li>
                )
              })}
            {data.homework.filter((h) => h.childId === c.id).length === 0 && (
              <p className="empty-msg">Заданий нет</p>
            )}
          </ul>
        </section>
      ))}
    </div>
  )
}
