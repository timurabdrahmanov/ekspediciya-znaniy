import { useState } from 'react'
import ChildHeader from './ChildHeader'
import TodayTab from './TodayTab'
import QuizzesTab from './QuizzesTab'
import MaterialsTab from './MaterialsTab'
import BadgesTab from './BadgesTab'
import { addXp, recordActivity, recordXpHistory, getEarnedBadges } from '../data/logic'

const TABS = [
  { key: 'today', label: 'Сегодня', icon: '🚀' },
  { key: 'quizzes', label: 'Квизы', icon: '🧩' },
  { key: 'materials', label: 'Материалы', icon: '📚' },
  { key: 'badges', label: 'Награды', icon: '🏅' },
]

export default function ChildMode({ childId, data, updateData, onExit, pushToast }) {
  const [tab, setTab] = useState('today')
  const child = data.children[childId]

  function applyChildUpdate(updater, xpGain, toastText) {
    updateData((prev) => {
      const prevChild = prev.children[childId]
      const prevBadges = new Set(getEarnedBadges(prevChild))

      let nextChild = updater({ ...prevChild })
      if (xpGain) nextChild = addXp(nextChild, xpGain)
      nextChild = recordActivity(nextChild)
      nextChild = recordXpHistory(nextChild, nextChild.xp)

      const newBadges = getEarnedBadges(nextChild).filter((id) => !prevBadges.has(id))
      if (newBadges.length > 0) {
        pushToast(`🏅 Новая награда получена!`, 'badge')
      }
      if (toastText) pushToast(toastText, 'ok')

      return {
        ...prev,
        children: {
          ...prev.children,
          [childId]: nextChild,
        },
      }
    })
  }

  function handleCompleteHomework(hwId) {
    const already = child.homeworkStatus && child.homeworkStatus[hwId]
    if (already) return
    applyChildUpdate(
      (c) => ({ ...c, homeworkStatus: { ...(c.homeworkStatus || {}), [hwId]: true } }),
      10,
      '+10 XP за домашнее задание! ⭐',
    )
  }

  function handleStudyMaterial(matId) {
    const already = (child.materialsStudied || []).includes(matId)
    if (already) return
    applyChildUpdate(
      (c) => ({ ...c, materialsStudied: [...(c.materialsStudied || []), matId] }),
      5,
      '+5 XP за изученный материал! 📖',
    )
  }

  function handleCompleteQuiz(quiz, result) {
    const xpGain = result.correct * 5 + 10
    applyChildUpdate(
      (c) => ({
        ...c,
        quizResults: {
          ...(c.quizResults || {}),
          [quiz.id]: {
            ...(c.quizResults?.[quiz.id]?.percent > result.percent
              ? c.quizResults[quiz.id]
              : result),
            percent: Math.max(c.quizResults?.[quiz.id]?.percent || 0, result.percent),
            lastPercent: result.percent,
          },
        },
      }),
      xpGain,
      `+${xpGain} XP за квиз! 🚀`,
    )
  }

  return (
    <div className="child-mode">
      <ChildHeader child={child} onExit={onExit} />

      <div className="tab-body">
        {tab === 'today' && (
          <TodayTab
            child={child}
            schedule={data.schedule}
            homework={data.homework}
            onCompleteHomework={handleCompleteHomework}
          />
        )}
        {tab === 'quizzes' && (
          <QuizzesTab child={child} quizzes={data.quizzes} onCompleteQuiz={handleCompleteQuiz} />
        )}
        {tab === 'materials' && (
          <MaterialsTab child={child} materials={data.materials} onStudyMaterial={handleStudyMaterial} />
        )}
        {tab === 'badges' && <BadgesTab child={child} />}
      </div>

      <nav className="tab-bar">
        {TABS.map((t) => (
          <button
            key={t.key}
            className={`tab-bar-btn ${tab === t.key ? 'tab-bar-btn-active' : ''}`}
            onClick={() => setTab(t.key)}
          >
            <span className="tab-bar-icon">{t.icon}</span>
            <span className="tab-bar-label">{t.label}</span>
          </button>
        ))}
      </nav>
    </div>
  )
}
