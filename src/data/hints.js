import { visitedToday, homeworkCompletionBySubject, averageRecentQuizScore } from './logic'

// Формирует список подсказок для родителя на основе правил из PRD 5.7
export function buildHints(children, homework, subjects) {
  const hints = []
  const childList = Object.values(children)

  childList.forEach((child) => {
    if (!visitedToday(child)) {
      hints.push({
        id: `visit-${child.id}`,
        type: 'warning',
        text: `${child.name} ещё не заходил(а) сегодня — можно напомнить.`,
      })
    }

    const bySubject = homeworkCompletionBySubject(child, homework, subjects)
    bySubject.forEach((s) => {
      if (s.percent !== null && s.percent < 50) {
        hints.push({
          id: `subject-${child.id}-${s.subject}`,
          type: 'warning',
          text: `У ${child.name} низкое выполнение домашних заданий по предмету «${s.subject}» (${s.percent}%). Стоит уделить внимание.`,
        })
      }
    })

    const avgQuiz = averageRecentQuizScore(child)
    if (avgQuiz !== null && avgQuiz < 60) {
      hints.push({
        id: `quiz-${child.id}`,
        type: 'warning',
        text: `Средний балл ${child.name} по последним квизам ${avgQuiz}% — можно повторить материал в игровой форме.`,
      })
    }

    if ((child.streak || 0) >= 3) {
      hints.push({
        id: `streak-${child.id}`,
        type: 'praise',
        text: `${child.name} держит серию из ${child.streak} дней подряд — отличный повод похвалить за регулярность!`,
      })
    }
  })

  if (childList.length === 2) {
    const [a, b] = childList
    const higher = a.xp >= b.xp ? a : b
    const lower = a.xp >= b.xp ? b : a
    if (higher.xp > 0) {
      const gapPercent = ((higher.xp - lower.xp) / higher.xp) * 100
      if (gapPercent > 35) {
        hints.push({
          id: 'xp-gap',
          type: 'info',
          text: `Заметен разрыв в опыте между детьми. Не стоит их сравнивать — лучше индивидуально поддержать ${lower.name}.`,
        })
      }
    }
  }

  return hints
}
