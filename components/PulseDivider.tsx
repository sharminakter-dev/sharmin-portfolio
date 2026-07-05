export default function PulseDivider() {
  return (
    <div className="pulse-divider max-w-content mx-auto px-6" aria-hidden="true">
      <svg
        viewBox="0 0 1180 32"
        className="w-full h-full"
        preserveAspectRatio="none"
      >
        <line
          x1="0"
          y1="16"
          x2="1180"
          y2="16"
          stroke="var(--line)"
          strokeWidth="1"
        />
        <polyline
          points="520,16 555,16 568,4 580,28 592,16 640,16"
          fill="none"
          stroke="#FFB454"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}
