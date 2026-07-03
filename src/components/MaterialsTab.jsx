export default function MaterialsTab({ child, materials, onStudyMaterial }) {
  const bySubject = materials.reduce((acc, m) => {
    acc[m.subject] = acc[m.subject] || []
    acc[m.subject].push(m)
    return acc
  }, {})

  const studied = new Set(child.materialsStudied || [])

  return (
    <div className="tab-content">
      <h2>📚 Материалы</h2>
      {Object.entries(bySubject).map(([subject, list]) => (
        <section className="panel" key={subject}>
          <h3 className="subject-heading">{subject}</h3>
          <ul className="material-list">
            {list.map((m) => {
              const isStudied = studied.has(m.id)
              return (
                <li key={m.id} className={`material-item ${isStudied ? 'material-item-done' : ''}`}>
                  <div className="material-text">
                    <span className="material-title">{m.title}</span>
                    {m.note && <span className="material-note">{m.note}</span>}
                  </div>
                  <button
                    className={`btn-material ${isStudied ? 'btn-material-done' : ''}`}
                    onClick={() => !isStudied && onStudyMaterial(m.id)}
                    disabled={isStudied}
                  >
                    {isStudied ? '✓ Изучено' : 'Отметить изучено'}
                  </button>
                </li>
              )
            })}
          </ul>
        </section>
      ))}
    </div>
  )
}
