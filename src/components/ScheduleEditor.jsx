import { useState } from 'react'
import { WEEKDAYS, SUBJECTS } from '../data/seed'

let idCounter = 1000

export default function ScheduleEditor({ data, updateData }) {
  const [time, setTime] = useState('09:00')
  const [subject, setSubject] = useState(SUBJECTS[0])
  const [day, setDay] = useState('mon')

  function addLesson() {
    updateData((prev) => ({
      ...prev,
      schedule: {
        ...prev.schedule,
        [day]: [...(prev.schedule[day] || []), { id: `sch-${idCounter++}`, time, subject }].sort((a, b) =>
          a.time.localeCompare(b.time),
        ),
      },
    }))
  }

  function removeLesson(dayKey, id) {
    updateData((prev) => ({
      ...prev,
      schedule: {
        ...prev.schedule,
        [dayKey]: prev.schedule[dayKey].filter((l) => l.id !== id),
      },
    }))
  }

  return (
    <div className="tab-content">
      <h2>🗓️ Расписание</h2>
      <section className="panel">
        <h3>Добавить урок</h3>
        <div className="form-row">
          <select value={day} onChange={(e) => setDay(e.target.value)}>
            {WEEKDAYS.map((w) => (
              <option key={w.key} value={w.key}>
                {w.label}
              </option>
            ))}
          </select>
          <input type="time" value={time} onChange={(e) => setTime(e.target.value)} />
          <select value={subject} onChange={(e) => setSubject(e.target.value)}>
            {SUBJECTS.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
          <button className="btn-primary" onClick={addLesson}>
            Добавить
          </button>
        </div>
      </section>

      {WEEKDAYS.map((w) => (
        <section className="panel" key={w.key}>
          <h3>{w.label}</h3>
          {(data.schedule[w.key] || []).length === 0 ? (
            <p className="empty-msg">Уроков нет</p>
          ) : (
            <ul className="editor-list">
              {data.schedule[w.key].map((l) => (
                <li key={l.id} className="editor-list-item">
                  <span>
                    {l.time} — {l.subject}
                  </span>
                  <button className="btn-danger" onClick={() => removeLesson(w.key, l.id)}>
                    Удалить
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>
      ))}
    </div>
  )
}
