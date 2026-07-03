import {
  getLevel,
  visitedToday,
  homeworkCompletion7d,
  averageRecentQuizScore,
  xpHistory14d,
  homeworkCompletionBySubject,
} from '../data/logic'
import { buildHints } from '../data/hints'
import { SUBJECTS } from '../data/seed'
import XpLineChart from './charts/XpLineChart'
import SubjectBarChart from './charts/SubjectBarChart'

const CHILD_COLORS = ['#7ea2ff', '#ff9f7e']

export default function ParentDashboard({ data }) {
  const children = Object.values(data.children)
  const hints = buildHints(data.children, data.homework, SUBJECTS)

  const xpSeries = children.map((c, i) => ({
    name: c.name,
    color: CHILD_COLORS[i % CHILD_COLORS.length],
    points: xpHistory14d(c),
  }))

  const subjectSeries = children.map((c, i) => ({
    name: c.name,
    color: CHILD_COLORS[i % CHILD_COLORS.length],
    values: Object.fromEntries(
      homeworkCompletionBySubject(c, data.homework, SUBJECTS).map((s) => [s.subject, s.percent ?? 0]),
    ),
  }))

  return (
    <div className="tab-content">
      <h2>📊 Дашборд</h2>

      <div className="parent-child-cards">
        {children.map((c, i) => {
          const level = getLevel(c.xp || 0)
          const completion = homeworkCompletion7d(c, data.homework)
          const avgQuiz = averageRecentQuizScore(c)
          const visited = visitedToday(c)
          return (
            <div className="panel parent-child-card" key={c.id}>
              <div className="parent-child-heading">
                <span className="child-avatar-big">{c.avatar}</span>
                <div>
                  <strong>{c.name}</strong>
                  <div className="parent-child-sub">🪐 Планета {level} · {c.xp || 0} XP</div>
                </div>
              </div>
              <ul className="parent-stat-list">
                <li>
                  <span>Серия дней</span>
                  <strong>🔥 {c.streak || 0}</strong>
                </li>
                <li>
                  <span>Выполнение ДЗ за 7 дней</span>
                  <strong>{completion === null ? '—' : `${completion}%`}</strong>
                </li>
                <li>
                  <span>Средний балл по квизам</span>
                  <strong>{avgQuiz === null ? '—' : `${avgQuiz}%`}</strong>
                </li>
                <li>
                  <span>Заходил(а) сегодня</span>
                  <strong>{visited ? '✅ Да' : '⏳ Нет'}</strong>
                </li>
              </ul>
            </div>
          )
        })}
      </div>

      <section className="panel">
        <h3>💡 Подсказки</h3>
        {hints.length === 0 ? (
          <p className="empty-msg">Пока всё стабильно, особых рекомендаций нет.</p>
        ) : (
          <ul className="hint-list">
            {hints.map((h) => (
              <li key={h.id} className={`hint-item hint-${h.type}`}>
                {h.text}
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="panel">
        <h3>📈 Накопленный опыт за 14 дней</h3>
        <XpLineChart series={xpSeries} />
      </section>

      <section className="panel">
        <h3>📊 Выполнение ДЗ по предметам</h3>
        <SubjectBarChart subjects={SUBJECTS} series={subjectSeries} />
      </section>
    </div>
  )
}
