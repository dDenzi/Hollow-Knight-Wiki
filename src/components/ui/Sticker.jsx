const POINTS = 14;

function burstPath() {
  const parts = [];
  for (let index = 0; index < POINTS * 2; index += 1) {
    const radius = index % 2 === 0 ? 47 : 37;
    const angle = (Math.PI * index) / POINTS - Math.PI / 2;
    parts.push(`${(50 + radius * Math.cos(angle)).toFixed(1)},${(50 + radius * Math.sin(angle)).toFixed(1)}`);
  }
  return `M${parts.join('L')}Z`;
}

const PATH = burstPath();

export default function Sticker({ text, color = 'var(--color-geo)', angle = '10deg', className = '' }) {
  return (
    <span className={`sticker ${className}`} style={{ '--r': angle }} aria-hidden="true">
      <svg viewBox="0 0 100 100">
        <path d={PATH} style={{ fill: color }} stroke="#15171d" strokeWidth="3.5" strokeLinejoin="round" />
      </svg>
      <span>{text}</span>
    </span>
  );
}
