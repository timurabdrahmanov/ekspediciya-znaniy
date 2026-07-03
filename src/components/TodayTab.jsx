import { WEEKDAYS } from '../data/seed'

const WEEKDAY_ORDER = ['mon', 'tue', 'wed', 'thu', 'fri']

function getTodayKey() {
  const jsDay = new Date().getDay() // 0=Sun..6=Sat
  const map = { 1: 'mon', 2: 'tue', 3: 'wed', 4: 'thu', 5: 'fri' }
  return map[jsDay] || null
}

export default function TodayTab({ child, schedule, homework, onCompleteHomework }) {
  const todayKey = getTodayKey()
  const todayLabel = WEEKDAYS.find((w) => w.key === todayKey)?.label
  const lessons = todayKey ? schedule[todayKey] || [] : []

  const myHomework = homework.filter((h) => h.childId === child.id)
  const done = myHomework.filter((h) => child.homeworkStatus && child.homeworkStatus[h.id])
  const pending = myHomework.filter((h) => !(child.homeworkStatus && child.homeworkStatus[h.id]))

  return (
    <div className="tab-content">
      <section className="panel">
        <h2>📅 Расписание {todayLabel ? `на ${todayLabel.toLowerCase()}` : 'на сегодня'}</h2>
        {lessons.length === 0 ? (
          <p className="empty-msg">Сегодня выходной в расписании — можно отдыхать! 🌈</p>
        ) : (
          <ul className="lesson-list">
            {lessons.map((l) => (
              <li key={l.id} className="lesson-item">
                <span className="lesson-time">{l.time}</span>
                <span className="lesson-subject">{l.subject}</span>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="panel">
        <h2>📝 Домашние задания</h2>
        {pending.length === 0 && done.length === 0 && (
          <p className="empty-msg">Заданий пока нет. Отличный день для отдыха! ✨</p>
        )}
        <ul className="homework-list">
          {pending.map((h) => (
            <li key={h.id} className="homework-item">
              <button
                className="hw-checkbox"
                onClick={() => onCompleteHomework(h.id)}
                aria-label="Отметить выполненным"
              >
                <span className="hw-circle" />
              </button>
              <div className="hw-text">
                <span className="hw-subject-tag">{h.subject}</span>
                <span className="hw-title">{h.title}</span>
              </div>
            </li>
          ))}
        </ul>
        {done.length > 0 && (
          <div className="homework-done-block">
            <p className="done-heading">Выполнено ({done.length})</p>
            <ul className="homework-list">
              {done.map((h) => (
                <li key={h.id} className="homework-item homework-item-done">
                  <span className="hw-checkbox hw-checkbox-done">
                    <span className="hw-circle hw-circle-done">✓</span>
                  </span>
                  <div className="hw-text">
                    <span className="hw-subject-tag">{h.subject}</span>
                    <span className="hw-title hw-title-done">{h.title}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>
    </div>
  )
}
