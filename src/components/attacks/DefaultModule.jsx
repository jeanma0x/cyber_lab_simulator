import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Shield, Zap, RotateCcw, CheckCircle } from 'lucide-react';
import { Tabs } from '../TabPanel';
import Terminal from '../Terminal';
import AttackDiagram from '../AttackDiagram';
import { useSimulation } from '../../hooks/useSimulation';

function SecurityScoreBar({ score }) {
  const barRef = useRef(null);

  useEffect(() => {
    let start = null;
    const duration = 1200;
    const animate = (ts) => {
      if (!start) start = ts;
      const progress = Math.min((ts - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      if (barRef.current) {
        barRef.current.style.width = `${eased * score}%`;
      }
      if (progress < 1) requestAnimationFrame(animate);
    };
    const t = setTimeout(() => requestAnimationFrame(animate), 400);
    return () => clearTimeout(t);
  }, [score]);

  const color = score >= 80 ? '#00ff88' : score >= 60 ? '#ffd700' : '#ff3366';

  return (
    <div className="space-y-2">
      <div className="flex justify-between text-sm">
        <span className="text-gray-400">Puntuación de seguridad</span>
        <span className="font-terminal" style={{ color }}>{score}%</span>
      </div>
      <div className="h-2 bg-[rgba(255,255,255,0.06)] rounded-full overflow-hidden">
        <div
          ref={barRef}
          className="h-full rounded-full transition-none"
          style={{ width: 0, backgroundColor: color }}
        />
      </div>
    </div>
  );
}

export default function DefaultModule({ attack }) {
  const { status, attackLines, defenseLines, isAttacking, isDefending, runAttack, runDefense, reset } =
    useSimulation(attack.attackCode, attack.defenseCode);

  const canAttack = status === 'idle';
  const canDefend = status === 'attacked';
  const isDone = status === 'defended';

  return (
    <Tabs tabs={['Descripción', 'Simulación', 'Diagrama', 'Defensa']}>
      {/* Tab 0: Description */}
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
      <div className="p-6 space-y-4">
        {/* Controls */}
        <div className="flex flex-wrap gap-3">
          <button
            onClick={runAttack}
            disabled={!canAttack}
            className={`flex items-center gap-2 px-4 py-2 text-sm font-medium rounded border transition-all ${
              canAttack
                ? 'border-[#ff3366] text-[#ff3366] hover:bg-[rgba(255,51,102,0.1)]'
                : 'border-gray-700 text-gray-600 cursor-not-allowed'
            }`}
          >
            <Zap size={14} />
            Lanzar ataque
          </button>

          <button
            onClick={runDefense}
            disabled={!canDefend}
            className={`flex items-center gap-2 px-4 py-2 text-sm font-medium rounded border transition-all ${
              canDefend
                ? 'border-[#00ff88] text-[#00ff88] hover:bg-[rgba(0,255,136,0.1)]'
                : 'border-gray-700 text-gray-600 cursor-not-allowed'
            }`}
          >
            <Shield size={14} />
            Ejecutar defensa
          </button>

          <button
            onClick={reset}
            className="flex items-center gap-2 px-4 py-2 text-sm font-medium rounded border border-gray-600 text-gray-400 hover:text-white hover:border-gray-400 transition-all"
          >
            <RotateCcw size={14} />
            Reset
          </button>
        </div>

        {/* Attack terminal */}
        {(attackLines.length > 0 || isAttacking) && (
          <div>
            <p className="text-xs text-gray-500 mb-2 font-terminal uppercase tracking-wider">
              ataque
            </p>
            <Terminal
              lines={attackLines}
              color="red"
              showCursor={isAttacking}
              height="h-56"
            />
          </div>
        )}

        {/* Banner after attack */}
        {(status === 'attacked' || status === 'defending' || isDone) && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="cyber-card-red p-4 text-sm text-[#ff3366]"
          >
            ⚠ Ataque completado. Sistema comprometido. Ejecuta la defensa para mitigar.
          </motion.div>
        )}

        {/* Defense terminal */}
        {(defenseLines.length > 0 || isDefending) && (
          <div>
            <p className="text-xs text-gray-500 mb-2 font-terminal uppercase tracking-wider">
              defensa
            </p>
            <Terminal
              lines={defenseLines}
              color="cyan"
              showCursor={isDefending}
              height="h-56"
            />
          </div>
        )}

        {isDone && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="cyber-card p-4 flex items-center gap-3 text-sm text-[#00ff88]"
          >
            <CheckCircle size={16} />
            Sistema defendido. Amenaza neutralizada.
          </motion.div>
        )}
      </div>

      {/* Tab 2: Diagram */}
      <div className="p-6 flex justify-center">
        <AttackDiagram steps={attack.diagramSteps} autoStart />
      </div>

      {/* Tab 3: Defense */}
      <div className="p-6 space-y-6">
        <SecurityScoreBar score={attack.securityScore} />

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
              <span className="ml-2 text-xs text-gray-500 font-terminal">defense.py</span>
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
