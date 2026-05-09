import { useEffect, useRef, useState } from 'react';

const NODE_COLORS = {
  victim: { fill: '#1e2230', stroke: '#6b7280', glow: '#6b7280' },
  attacker: { fill: '#2a0a14', stroke: '#ff3366', glow: '#ff3366' },
  neutral: { fill: '#161b26', stroke: '#4b5563', glow: '#4b5563' },
  payload: { fill: '#001a26', stroke: '#00d4ff', glow: '#00d4ff' },
  'outcome-bad': { fill: '#2a0a14', stroke: '#ff3366', glow: '#ff3366' },
  'outcome-good': { fill: '#001a14', stroke: '#00ff88', glow: '#00ff88' },
};

export default function AttackDiagram({ steps = [], autoStart = false }) {
  const [activeStep, setActiveStep] = useState(-1);
  const intervalRef = useRef(null);
  const startedRef = useRef(false);

  const start = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    setActiveStep(0);
    let current = 0;
    intervalRef.current = setInterval(() => {
      current += 1;
      if (current >= steps.length) {
        clearInterval(intervalRef.current);
        return;
      }
      setActiveStep(current);
    }, 600);
  };

  useEffect(() => {
    if (autoStart && !startedRef.current) {
      startedRef.current = true;
      const t = setTimeout(start, 300);
      return () => clearTimeout(t);
    }
    return () => clearInterval(intervalRef.current);
  }, [autoStart]);

  const nodeW = 220;
  const nodeH = 42;
  const nodeX = 40;
  const gap = 28;
  const svgHeight = steps.length * (nodeH + gap) + gap;

  return (
    <div className="flex flex-col items-center gap-4">
      <svg
        width={nodeW + nodeX * 2}
        height={svgHeight}
        className="overflow-visible"
        style={{ maxWidth: '100%' }}
      >
        <defs>
          {Object.entries(NODE_COLORS).map(([type, c]) => (
            <filter key={type} id={`glow-${type}`} x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="4" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          ))}
        </defs>

        {steps.map((step, i) => {
          const y = gap + i * (nodeH + gap);
          const isActive = i === activeStep;
          const isDone = i < activeStep;
          const colors = NODE_COLORS[step.type] || NODE_COLORS.neutral;

          return (
            <g key={i}>
              {/* Arrow from previous node */}
              {i > 0 && (
                <line
                  x1={nodeX + nodeW / 2}
                  y1={y - gap}
                  x2={nodeX + nodeW / 2}
                  y2={y}
                  stroke={isDone || isActive ? colors.stroke : '#2d3748'}
                  strokeWidth={isActive ? 2 : 1}
                  strokeDasharray={isActive ? 'none' : '4,4'}
                  markerEnd={`url(#arrow-${isActive || isDone ? 'active' : 'inactive'})`}
                />
              )}

              {/* Node rect */}
              <rect
                x={nodeX}
                y={y}
                width={nodeW}
                height={nodeH}
                rx={6}
                fill={colors.fill}
                stroke={isActive ? colors.stroke : isDone ? `${colors.stroke}88` : '#2d3748'}
                strokeWidth={isActive ? 2 : 1}
                filter={isActive ? `url(#glow-${step.type})` : undefined}
                style={{ transition: 'all 0.3s ease' }}
              />

              {/* Step number */}
              <text
                x={nodeX + 14}
                y={y + nodeH / 2 + 4}
                fill={isActive ? colors.stroke : '#4b5563'}
                fontSize={11}
                fontFamily="JetBrains Mono, monospace"
                fontWeight="bold"
              >
                {String(i + 1).padStart(2, '0')}
              </text>

              {/* Label */}
              <text
                x={nodeX + 36}
                y={y + nodeH / 2 + 4}
                fill={isActive ? '#f1f5f9' : isDone ? '#94a3b8' : '#6b7280'}
                fontSize={12}
                fontFamily="Inter, sans-serif"
                style={{ transition: 'fill 0.3s ease' }}
              >
                {step.label}
              </text>
            </g>
          );
        })}

        <defs>
          <marker id="arrow-active" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
            <path d="M0,0 L0,6 L8,3 z" fill="#00d4ff" />
          </marker>
          <marker id="arrow-inactive" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
            <path d="M0,0 L0,6 L8,3 z" fill="#2d3748" />
          </marker>
        </defs>
      </svg>

      <button
        onClick={start}
        className="px-4 py-2 text-sm font-terminal border border-[rgba(0,212,255,0.3)] text-[#00d4ff] rounded hover:bg-[rgba(0,212,255,0.1)] transition-colors"
      >
        {activeStep >= 0 ? 'Reiniciar animación' : 'Iniciar animación'}
      </button>
    </div>
  );
}
