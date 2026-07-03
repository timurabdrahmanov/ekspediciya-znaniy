import { useEffect, useState, useCallback, useRef } from 'react'
import StartScreen from './components/StartScreen'
import ChildMode from './components/ChildMode'
import ParentMode from './components/ParentMode'
import Toast from './components/Toast'
import { loadData, saveData } from './data/storage'

export default function App() {
  const [data, setData] = useState(null)
  const [view, setView] = useState('start') // 'start' | 'child1' | 'child2' | 'parent'
  const [toasts, setToasts] = useState([])
  const toastId = useRef(0)

  useEffect(() => {
    setData(loadData())
  }, [])

  const updateData = useCallback((updater) => {
    setData((prev) => {
      const next = typeof updater === 'function' ? updater(prev) : updater
      saveData(next)
      return next
    })
  }, [])

  const pushToast = useCallback((text, kind = 'ok') => {
    const id = ++toastId.current
    setToasts((t) => [...t, { id, text, kind }])
    setTimeout(() => {
      setToasts((t) => t.filter((x) => x.id !== id))
    }, 2600)
  }, [])

  if (!data) {
    return <div className="loading-screen">Загрузка… 🚀</div>
  }

  return (
    <div className="app-root">
      <Toast toasts={toasts} />
      {view === 'start' && <StartScreen data={data} onSelect={setView} />}
      {(view === 'child1' || view === 'child2') && (
        <ChildMode
          childId={view}
          data={data}
          updateData={updateData}
          onExit={() => setView('start')}
          pushToast={pushToast}
        />
      )}
      {view === 'parent' && <ParentMode data={data} updateData={updateData} onExit={() => setView('start')} />}
    </div>
  )
}
