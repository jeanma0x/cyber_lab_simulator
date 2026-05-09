import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, Zap, RotateCcw } from 'lucide-react';
import { Tabs } from '../TabPanel';
import AttackDiagram from '../AttackDiagram';

const MAX_REQUESTS = 50;

function ServerStatus({ percent }) {
  if (percent < 40) return <span className="text-[#00ff88]">🟢 En línea</span>;
  if (percent < 80) return <span className="text-[#ffd700]">🟡 Degradado</span>;
  return <span className="text-[#ff3366]">🔴 Fuera de línea</span>;
}

export default function DosModule({ attack }) {
  const [count, setCount] = useState(0);
  const [running, setRunning] = useState(false);
  const [defended, setDefended] = useState(false);
  const [blocked, setBlocked] = useState(false);
  const intervalRef = useRef(null);

  const percent = Math.round((count / MAX_REQUESTS) * 100);

  const startAttack = () => {
    if (running || defended) return;
    setRunning(true);
    setBlocked(false);
    setCount(0);

    intervalRef.current = setInterval(() => {
      setCount((c) => {
        if (c >= MAX_REQUESTS) {
          clearInterval(intervalRef.current);
          setRunning(false);
          return c;
        }
        return c + 1;
      });
    }, 100);
  };

  const runDefense = () => {
    clearInterval(intervalRef.current);
    setRunning(false);
    setDefended(true);
    setBlocked(true);
  };

  const reset = () => {
    clearInterval(intervalRef.current);
    setCount(0);
    setRunning(false);
    setDefended(false);
    setBlocked(false);
  };

  useEffect(() => () => clearInterval(intervalRef.current), []);

  const barColor = percent < 40 ? '#00ff88' : percent < 80 ? '#ffd700' : '#ff3366';

  return (
    <Tabs tabs={['Descripción', 'Simulación', 'Diagrama', 'Defensa']}>
      {/* Tab 0 */}
      <div className="p-6 space-y-6">
        <p className="text-gray-300 leading-relaxed">{attack.description}</p>
        <div className="cyber-card p-4 space-y-3">
          <h3 className="text-[#00d4ff] font-semibold text-sm uppercase tracking-wider">
            Datos del ataque
          </h3>
          <ul className="space-y-2">
            {attack.facts.map((fact, i) => (
              <li key={i} className="flex gap-3 text-sm text-gray-400">
                <span className="text-[#00d4ff] mt-0.5 flex-shrink-0">▸</span>
                {fact}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Tab 1: Simulation */}
      <div className="p-6 space-y-5">
        {/* Controls */}
        <div className="flex flex-wrap gap-3">
          <button
            onClick={startAttack}
            disabled={running || count === MAX_REQUESTS}
            className={`flex items-center gap-2 px-4 py-2 text-sm font-medium rounded border transition-all ${
              !running && count < MAX_REQUESTS
                ? 'border-[#ff3366] text-[#ff3366] hover:bg-[rgba(255,51,102,0.1)]'
                : 'border-gray-700 text-gray-600 cursor-not-allowed'
            }`}
          >
            <Zap size={14} />
            Lanzar ataque
          </button>

          <button
            onClick={runDefense}
            disabled={!running && count < MAX_REQUESTS && count > 0 ? false : count === 0 || defended}
            className={`flex items-center gap-2 px-4 py-2 text-sm font-medium rounded border transition-all ${
              count > 0 && !defended
                ? 'border-[#00ff88] text-[#00ff88] hover:bg-[rgba(0,255,136,0.1)]'
                : 'border-gray-700 text-gray-600 cursor-not-allowed'
            }`}
          >
            <Shield size={14} />
            Activar defensa
          </button>

          <button
            onClick={reset}
            className="flex items-center gap-2 px-4 py-2 text-sm font-medium rounded border border-gray-600 text-gray-400 hover:text-white hover:border-gray-400 transition-all"
          >
            <RotateCcw size={14} />
            Reset
          </button>
        </div>

        {/* Request counter */}
        <div className="cyber-card p-5 space-y-2">
          <div className="flex justify-between items-center">
            <span className="text-gray-400 text-sm font-terminal">Solicitudes enviadas</span>
            <span className="font-terminal text-2xl" style={{ color: barColor }}>
              {count}
              <span className="text-gray-600 text-base">/{MAX_REQUESTS}</span>
            </span>
          </div>

          {/* Progress bar */}
          <div className="h-3 bg-[rgba(255,255,255,0.06)] rounded-full overflow-hidden">
            <motion.div
              className="h-full rounded-full"
              style={{ backgroundColor: barColor }}
              animate={{ width: `${percent}%` }}
              transition={{ duration: 0.1 }}
            />
          </div>
        </div>

        {/* Server status */}
        <div className="cyber-card p-5 space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-gray-400 text-sm">Estado del servidor</span>
            <span className="font-terminal text-sm">
              <ServerStatus percent={percent} />
            </span>
          </div>

          <div>
            <div className="flex justify-between text-xs text-gray-600 mb-1">
              <span>Carga del servidor</span>
              <span>{percent}%</span>
            </div>
            <div className="h-2 bg-[rgba(255,255,255,0.06)] rounded-full overflow-hidden">
              <motion.div
                className="h-full rounded-full"
                style={{ backgroundColor: barColor }}
                animate={{ width: `${percent}%` }}
                transition={{ duration: 0.1 }}
              />
            </div>
          </div>

          {percent >= 80 && !defended && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-xs text-[#ff3366] font-terminal"
            >
              ⚠ Servidor sobrecargado — Usuarios legítimos sin acceso
            </motion.div>
          )}
        </div>

        {/* Defense banner */}
        <AnimatePresence>
          {blocked && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="cyber-card p-4 border-[rgba(0,255,136,0.3)] text-sm text-[#00ff88] space-y-1"
            >
              <div className="font-semibold">✓ Rate limiting activado</div>
              <div className="text-xs text-gray-400">IP bloqueada: 10.0.0.55 — Límite: 10 req/min</div>
              <div className="text-xs text-gray-400">Tráfico legítimo restaurado</div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Tab 2: Diagram */}
      <div className="p-6 flex justify-center">
        <AttackDiagram steps={attack.diagramSteps} autoStart />
      </div>

      {/* Tab 3: Defense */}
      <div className="p-6 space-y-6">
        <div className="cyber-card p-4 space-y-3">
          <h3 className="text-[#00ff88] font-semibold text-sm uppercase tracking-wider">
            Medidas de prevención
          </h3>
          <ul className="space-y-2">
            {attack.preventionTips.map((tip, i) => (
              <li key={i} className="flex gap-3 text-sm text-gray-400">
                <Shield size={14} className="text-[#00ff88] mt-0.5 flex-shrink-0" />
                {tip}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-xs text-gray-500 mb-2 font-terminal uppercase tracking-wider">
            código de defensa
          </p>
          <div className="rounded-lg overflow-hidden border border-[rgba(0,212,255,0.15)]">
            <div className="flex items-center gap-2 px-4 py-2 bg-[rgba(255,255,255,0.04)] border-b border-[rgba(0,212,255,0.1)]">
              <span className="w-3 h-3 rounded-full bg-[#ff5f57]" />
              <span className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
              <span className="w-3 h-3 rounded-full bg-[#28c840]" />
              <span className="ml-2 text-xs text-gray-500 font-terminal">rate_limiter.py</span>
            </div>
            <pre className="p-4 overflow-x-auto font-terminal text-xs text-[#00d4ff] bg-[#060a14] max-h-96 overflow-y-auto leading-relaxed">
              <code>{attack.defenseCode}</code>
            </pre>
          </div>
        </div>
      </div>
    </Tabs>
  );
}
