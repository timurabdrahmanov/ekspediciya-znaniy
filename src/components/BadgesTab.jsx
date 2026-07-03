import { BADGE_DEFS, getEarnedBadges } from '../data/logic'

export default function BadgesTab({ child }) {
  const earned = new Set(getEarnedBadges(child))

  return (
    <div className="tab-content">
      <h2>🏅 Награды</h2>
      <div className="badge-grid">
        {BADGE_DEFS.map((b) => {
          const isEarned = earned.has(b.id)
          return (
            <div key={b.id} className={`badge-card ${isEarned ? 'badge-earned' : 'badge-dim'}`}>
              <span className="badge-icon">{b.icon}</span>
              <span className="badge-label">{b.label}</span>
              {!isEarned && <span className="badge-lock">🔒</span>}
            </div>
          )
        })}
      </div>
    </div>
  )
}
