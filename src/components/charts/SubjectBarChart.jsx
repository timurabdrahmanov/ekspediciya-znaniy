export default function SubjectBarChart({ subjects, series }) {
  // series: [{ name, color, values: { [subject]: percent|null } }]
  const width = 560
  const height = 240
  const padding = 40
  const groupWidth = (width - padding * 2) / subjects.length
  const barWidth = Math.min(24, groupWidth / (series.length + 1))

  const yFor = (pct) => height - padding - (pct / 100) * (height - padding * 2)

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="chart-svg">
      <line x1={padding} y1={height - padding} x2={width - padding} y2={height - padding} stroke="#3a4a7a" />
      <line x1={padding} y1={padding} x2={padding} y2={height - padding} stroke="#3a4a7a" />
      {subjects.map((subject, si) => {
        const groupX = padding + si * groupWidth
        return (
          <g key={subject}>
            {series.map((s, i) => {
              const pct = s.values[subject] ?? 0
              const barH = (pct / 100) * (height - padding * 2)
              const x = groupX + i * (barWidth + 4) + 6
              return (
                <rect
                  key={s.name}
                  x={x}
                  y={yFor(pct)}
                  width={barWidth}
                  height={barH}
                  fill={s.color}
                  rx="3"
                />
              )
            })}
            <text
              x={groupX + groupWidth / 2}
              y={height - padding + 14}
              fontSize="9"
              fill="#dbe4ff"
              textAnchor="middle"
            >
              {subject.length > 10 ? subject.slice(0, 9) + '…' : subject}
            </text>
          </g>
        )
      })}
      <g transform={`translate(${padding}, 12)`}>
        {series.map((s, i) => (
          <g key={s.name} transform={`translate(${i * 110}, 0)`}>
            <rect width="10" height="10" fill={s.color} rx="2" />
            <text x="16" y="9" fontSize="11" fill="#dbe4ff">
              {s.name}
            </text>
          </g>
        ))}
      </g>
    </svg>
  )
}
