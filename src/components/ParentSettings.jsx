import { useState } from 'react'

const EMOJI_OPTIONS = ['🧑‍🚀', '👩‍🚀', '👦', '👧', '🦸', '🦸‍♀️', '🐱', '🐶', '🦊', '🐼', '🚀', '⭐']

export default function ParentSettings({ data, updateData }) {
  const [names, setNames] = useState(
    Object.fromEntries(Object.values(data.children).map((c) => [c.id, c.name])),
  )

  function saveName(childId) {
    const value = (names[childId] || '').trim()
    if (!value) return
    updateData((prev) => ({
      ...prev,
      children: {
        ...prev.children,
        [childId]: { ...prev.children[childId], name: value },
      },
    }))
  }

  function setAvatar(childId, avatar) {
    updateData((prev) => ({
      ...prev,
      children: {
        ...prev.children,
        [childId]: { ...prev.children[childId], avatar },
      },
    }))
  }

  return (
    <div className="tab-content">
      <h2>⚙️ Настройки</h2>
      {Object.values(data.children).map((c) => (
        <section className="panel" key={c.id}>
          <h3>
            {c.avatar} {c.name}
          </h3>
          <div className="form-row">
            <input
              type="text"
              value={names[c.id]}
              onChange={(e) => setNames((n) => ({ ...n, [c.id]: e.target.value }))}
              placeholder="Имя ребёнка"
            />
            <button className="btn-primary" onClick={() => saveName(c.id)}>
              Сохранить имя
            </button>
          </div>
          <p className="settings-label">Выберите аватар:</p>
          <div className="emoji-picker">
            {EMOJI_OPTIONS.map((e) => (
              <button
                key={e}
                className={`emoji-option ${c.avatar === e ? 'emoji-option-selected' : ''}`}
                onClick={() => setAvatar(c.id, e)}
              >
                {e}
              </button>
            ))}
          </div>
        </section>
      ))}
    </div>
  )
}
