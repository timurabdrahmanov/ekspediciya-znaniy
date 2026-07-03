// Игровая логика: уровни, стрики, бейджи, статистика

export const XP_PER_LEVEL = 100

export function todayIso() {
  return new Date().toISOString().slice(0, 10)
}

export function isoDaysAgo(n) {
  const d = new Date()
  d.setDate(d.getDate() - n)
  return d.toISOString().slice(0, 10)
}

export function getLevel(xp) {
  return Math.floor(xp / XP_PER_LEVEL) + 1
}

export function getLevelProgress(xp) {
  const inLevel = xp % XP_PER_LEVEL
  return { current: inLevel, needed: XP_PER_LEVEL, percent: Math.round((inLevel / XP_PER_LEVEL) * 100) }
}

// Записать активность за сегодня, пересчитать стрик
export function recordActivity(child) {
  const today = todayIso()
  const yesterday = isoDaysAgo(1)
  const log = { ...(child.activityLog || {}) }

  if (log[today]) {
    // уже был активен сегодня, стрик не меняем
    return { ...child, activityLog: log, lastActiveDate: today }
  }

  log[today] = true

  let streak = child.streak || 0
  if (child.lastActiveDate === yesterday || streak === 0) {
    streak = streak + 1
  } else if (child.lastActiveDate === today) {
    // no-op
  } else {
    // пропущен день (или больше) -> стрик начинается заново
    streak = 1
  }

  return { ...child, activityLog: log, lastActiveDate: today, streak }
}

export function addXp(child, amount) {
  return { ...child, xp: (child.xp || 0) + amount }
}

// Проверка активности "сегодня" для дашборда
export function visitedToday(child) {
  return !!(child.activityLog && child.activityLog[todayIso()])
}

// % выполнения дз за последние 7 дней (по всем заданиям со сроком в этом окне)
export function homeworkCompletion7d(child, homeworkList) {
  const since = isoDaysAgo(6)
  const relevant = homeworkList.filter((h) => h.childId === child.id && h.dueDate >= since && h.dueDate <= todayIso())
  if (relevant.length === 0) return null
  const done = relevant.filter((h) => child.homeworkStatus && child.homeworkStatus[h.id]).length
  return Math.round((done / relevant.length) * 100)
}

// % выполнения дз по предмету (все задания, не только последние 7 дней) — для графика родителя
export function homeworkCompletionBySubject(child, homeworkList, subjects) {
  return subjects.map((subject) => {
    const relevant = homeworkList.filter((h) => h.childId === child.id && h.subject === subject)
    if (relevant.length === 0) return { subject, percent: null }
    const done = relevant.filter((h) => child.homeworkStatus && child.homeworkStatus[h.id]).length
    return { subject, percent: Math.round((done / relevant.length) * 100) }
  })
}

// Средний балл по последним квизам (в процентах)
export function averageRecentQuizScore(child) {
  const results = Object.values(child.quizResults || {})
  if (results.length === 0) return null
  const recent = results.slice(-5)
  const avg = recent.reduce((sum, r) => sum + r.percent, 0) / recent.length
  return Math.round(avg)
}

// накопленный XP по дням за последние N дней (аппроксимация: используем activityLog + текущий XP)
// Так как история начисления XP по дням не хранится отдельно, строим по логу активности:
// день с активностью считается точкой роста. Для простоты используем xpHistory, если она есть.
export function xpHistory14d(child) {
  const history = child.xpHistory || {}
  const days = []
  for (let i = 13; i >= 0; i--) {
    const iso = isoDaysAgo(i)
    days.push({ date: iso, xp: history[iso] ?? null })
  }
  // Заполним пропуски последним известным значением (cumulative), стартуя с 0
  let last = 0
  return days.map((d) => {
    if (d.xp === null) {
      return { date: d.date, xp: last }
    }
    last = d.xp
    return { date: d.date, xp: last }
  })
}

export function recordXpHistory(child, totalXp) {
  const today = todayIso()
  const xpHistory = { ...(child.xpHistory || {}) }
  xpHistory[today] = totalXp
  return { ...child, xpHistory }
}

// --- Бейджи ---
export const BADGE_DEFS = [
  {
    id: 'first-homework',
    label: 'Первое задание',
    icon: '🌟',
    check: (child) => Object.values(child.homeworkStatus || {}).some(Boolean),
  },
  {
    id: 'streak-3',
    label: 'Серия 3 дня',
    icon: '🔥',
    check: (child) => (child.streak || 0) >= 3,
  },
  {
    id: 'streak-7',
    label: 'Серия 7 дней',
    icon: '☄️',
    check: (child) => (child.streak || 0) >= 7,
  },
  {
    id: 'perfect-quiz',
    label: 'Идеальный квиз',
    icon: '🏆',
    check: (child) => Object.values(child.quizResults || {}).some((r) => r.percent === 100),
  },
  {
    id: 'level-3',
    label: 'Третья планета',
    icon: '🪐',
    check: (child) => getLevel(child.xp || 0) >= 3,
  },
  {
    id: 'level-5',
    label: 'Пятая планета',
    icon: '🌌',
    check: (child) => getLevel(child.xp || 0) >= 5,
  },
  {
    id: 'materials-3',
    label: '3 материала изучено',
    icon: '📚',
    check: (child) => (child.materialsStudied || []).length >= 3,
  },
  {
    id: 'materials-5',
    label: '5 материалов изучено',
    icon: '🔭',
    check: (child) => (child.materialsStudied || []).length >= 5,
  },
]

export function getEarnedBadges(child) {
  return BADGE_DEFS.filter((b) => b.check(child)).map((b) => b.id)
}
