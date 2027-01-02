export default function Contours() {
  return (
    <svg
      className="contours"
      viewBox="0 0 1200 400"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="thread">
          <stop stopColor="#dc542d" />
          <stop offset=".42" stopColor="#e9a569" stopOpacity=".08" />
          <stop offset=".65" stopColor="#e9a569" stopOpacity=".1" />
          <stop offset="1" stopColor="#c94527" />
        </linearGradient>
      </defs>
      <g stroke="url(#thread)" strokeWidth=".85" fill="none">
        {Array.from({ length: 17 }, (_, i) => (
          <path
            key={i}
            d={`M-100 ${38 + i * 19} C 230 ${70 + i * 26} 140 ${470 - i * 4} 555 ${368 - i * 3} S 970 ${-180 + i * 38} 1320 ${212 - i * 10}`}
          />
        ))}
      </g>
    </svg>
  )
}
