import { useState } from 'react'
import { SUBJECTS } from '../data/seed'

let idCounter = 3000

export default function MaterialsEditor({ data, updateData }) {
  const [subject, setSubject] = useState(SUBJECTS[0])
  const [title, setTitle] = useState('')
  const [note, setNote] = useState('')

  function addMaterial() {
    if (!title.trim()) return
    updateData((prev) => ({
      ...prev,
      materials: [
        ...prev.materials,
        { id: `mat-${idCounter++}`, subject, title: title.trim(), note: note.trim() },
      ],
    }))
    setTitle('')
    setNote('')
  }

  function removeMaterial(id) {
    updateData((prev) => ({
      ...prev,
      materials: prev.materials.filter((m) => m.id !== id),
    }))
  }

  return (
    <div className="tab-content">
      <h2>📚 Материалы</h2>
      <section className="panel">
        <h3>Добавить материал</h3>
        <div className="form-row form-row-wrap">
          <select value={subject} onChange={(e) => setSubject(e.target.value)}>
            {SUBJECTS.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
          <input
            type="text"
            placeholder="Название материала"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <input type="text" placeholder="Примечание" value={note} onChange={(e) => setNote(e.target.value)} />
          <button className="btn-primary" onClick={addMaterial}>
            Добавить
          </button>
        </div>
      </section>

      <section className="panel">
        <h3>Список материалов</h3>
        <ul className="editor-list">
          {data.materials.map((m) => (
            <li key={m.id} className="editor-list-item">
              <span>
                [{m.subject}] {m.title} {m.note ? `— ${m.note}` : ''}
              </span>
              <button className="btn-danger" onClick={() => removeMaterial(m.id)}>
                Удалить
              </button>
            </li>
          ))}
          {data.materials.length === 0 && <p className="empty-msg">Материалов нет</p>}
        </ul>
      </section>
    </div>
  )
}
