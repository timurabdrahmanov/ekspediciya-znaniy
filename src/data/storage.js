import { buildSeedData } from './seed'

const STORAGE_KEY = 'ekspediciya-znaniy-data-v1'

export function loadData() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) {
      const seed = buildSeedData()
      saveData(seed)
      return seed
    }
    return JSON.parse(raw)
  } catch (e) {
    console.error('Не удалось загрузить данные, используем начальные', e)
    const seed = buildSeedData()
    saveData(seed)
    return seed
  }
}

export function saveData(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
  } catch (e) {
    console.error('Не удалось сохранить данные', e)
  }
}

export function resetData() {
  const seed = buildSeedData()
  saveData(seed)
  return seed
}
