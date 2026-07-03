import { getLevel, getLevelProgress } from '../data/logic'

export default function ChildHeader({ child, onExit }) {
  const level = getLevel(child.xp || 0)
  const progress = getLevelProgress(child.xp || 0)

  return (
    <div className="child-header">
      <button className="exit-btn" onClick={onExit} aria-label="Выйти">
        ⟵
      </button>
      <div className="child-header-info">
        <span className="child-avatar-big">{child.avatar}</span>
        <div className="child-header-text">
          <div className="child-name-row">
            <strong>{child.name}</strong>
            <span className="level-pill">🪐 Планета {level}</span>
          </div>
          <div className="xp-bar-track">
            <div className="xp-bar-fill" style={{ width: `${progress.percent}%` }} />
          </div>
          <div className="xp-bar-label">
            {progress.current} / {progress.needed} XP до новой планеты
          </div>
        </div>
        <div className="streak-pill" title="Серия дней подряд">
          🔥 {child.streak || 0}
        </div>
      </div>
    </div>
  )
}
