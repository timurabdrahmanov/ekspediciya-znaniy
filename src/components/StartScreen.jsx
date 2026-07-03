export default function StartScreen({ data, onSelect }) {
  const { child1, child2 } = data.children
  return (
    <div className="start-screen">
      <div className="stars-bg" />
      <h1 className="start-title">🚀 Экспедиция знаний</h1>
      <p className="start-subtitle">Выберите, кто отправляется в путешествие</p>
      <div className="start-cards">
        <button className="start-card" onClick={() => onSelect('child1')}>
          <span className="start-card-avatar">{child1.avatar}</span>
          <span className="start-card-name">{child1.name}</span>
        </button>
        <button className="start-card" onClick={() => onSelect('child2')}>
          <span className="start-card-avatar">{child2.avatar}</span>
          <span className="start-card-name">{child2.name}</span>
        </button>
        <button className="start-card start-card-parent" onClick={() => onSelect('parent')}>
          <span className="start-card-avatar">🧑‍💼</span>
          <span className="start-card-name">Родитель</span>
        </button>
      </div>
    </div>
  )
}
