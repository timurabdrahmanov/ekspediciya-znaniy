import { useState } from 'react'
import ParentDashboard from './ParentDashboard'
import ScheduleEditor from './ScheduleEditor'
import HomeworkEditor from './HomeworkEditor'
import MaterialsEditor from './MaterialsEditor'
import QuizBuilder from './QuizBuilder'
import ParentSettings from './ParentSettings'

const SECTIONS = [
  { key: 'dashboard', label: 'Дашборд', icon: '📊' },
  { key: 'schedule', label: 'Расписание', icon: '🗓️' },
  { key: 'homework', label: 'Задания', icon: '📝' },
  { key: 'materials', label: 'Материалы', icon: '📚' },
  { key: 'quizzes', label: 'Квизы', icon: '🧩' },
  { key: 'settings', label: 'Настройки', icon: '⚙️' },
]

export default function ParentMode({ data, updateData, onExit }) {
  const [section, setSection] = useState('dashboard')

  return (
    <div className="parent-mode">
      <div className="parent-header">
        <button className="exit-btn" onClick={onExit} aria-label="Выйти">
          ⟵
        </button>
        <h1 className="parent-title">🧑‍💼 Родительский режим</h1>
      </div>

      <nav className="parent-nav">
        {SECTIONS.map((s) => (
          <button
            key={s.key}
            className={`parent-nav-btn ${section === s.key ? 'parent-nav-btn-active' : ''}`}
            onClick={() => setSection(s.key)}
          >
            <span>{s.icon}</span> {s.label}
          </button>
        ))}
      </nav>

      <div className="parent-body">
        {section === 'dashboard' && <ParentDashboard data={data} />}
        {section === 'schedule' && <ScheduleEditor data={data} updateData={updateData} />}
        {section === 'homework' && <HomeworkEditor data={data} updateData={updateData} />}
        {section === 'materials' && <MaterialsEditor data={data} updateData={updateData} />}
        {section === 'quizzes' && <QuizBuilder data={data} updateData={updateData} />}
        {section === 'settings' && <ParentSettings data={data} updateData={updateData} />}
      </div>
    </div>
  )
}
