export default function XpLineChart({ series }) {
  // series: [{ name, color, points: [{date, xp}] }]
  const width = 560
  const height = 220
  const padding = 32

  const allXp = series.flatMap((s) => s.points.map((p) => p.xp))
  const maxXp = Math.max(1, ...allXp)
  const pointCount = series[0]?.points.length || 1

  const xFor = (i) => padding + (i * (width - padding * 2)) / Math.max(1, pointCount - 1)
  const yFor = (xp) => height - padding - (xp / maxXp) * (height - padding * 2)

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="chart-svg">
      <line x1={padding} y1={height - padding} x2={width - padding} y2={height - padding} stroke="#3a4a7a" />
      <line x1={padding} y1={padding} x2={padding} y2={height - padding} stroke="#3a4a7a" />
      {series.map((s) => {
        const path = s.points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${xFor(i)} ${yFor(p.xp)}`).join(' ')
        return (
          <g key={s.name}>
            <path d={path} fill="none" stroke={s.color} strokeWidth="3" />
            {s.points.map((p, i) => (
              <circle key={i} cx={xFor(i)} cy={yFor(p.xp)} r="3" fill={s.color} />
            ))}
          </g>
        )
      })}
      <g transform={`translate(${width - padding - 120}, ${padding})`}>
        {series.map((s, i) => (
          <g key={s.name} transform={`translate(0, ${i * 18})`}>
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
