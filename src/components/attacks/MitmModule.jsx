import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, Zap, RotateCcw, Lock } from 'lucide-react';
import { Tabs } from '../TabPanel';
import AttackDiagram from '../AttackDiagram';

// Steps: 0=idle, 1=at client, 2=at attacker, 3=modified, 4=at server, 5=done
function MessageFlow({ secure = false }) {
  const [step, setStep] = useState(0);
  const [running, setRunning] = useState(false);
  const [arrow1, setArrow1] = useState(false);
  const [arrow2, setArrow2] = useState(false);
  const [rejected, setRejected] = useState(false);
  const timeouts = useRef([]);

  const clear = () => timeouts.current.forEach(clearTimeout);

  const run = () => {
    if (running) return;
    setRunning(true);
    setStep(0);
    setArrow1(false);
    setArrow2(false);
    setRejected(false);
    clear();

    const t = (fn, ms) => {
      const id = setTimeout(fn, ms);
      timeouts.current.push(id);
    };

    t(() => setStep(1), 300);
    t(() => { setArrow1(true); setStep(2); }, 1200);
    t(() => setStep(3), 2500); // modified in attacker
    t(() => { setArrow2(true); setStep(4); }, 3800);
    t(() => {
      setStep(5);
      if (secure) setRejected(true);
      setRunning(false);
    }, 5000);
  };

  const reset = () => {
    clear();
    setStep(0);
    setRunning(false);
    setArrow1(false);
    setArrow2(false);
    setRejected(false);
  };

  useEffect(() => () => clear(), []);

  const originalAmount = '$100';
  const modifiedAmount = '$1000';

  const ClientMsg = () => (
    <AnimatePresence>
      {step >= 1 && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className={`rounded-lg px-3 py-2 text-xs font-terminal border ${
            secure
              ? 'border-[#00ff88] text-[#00ff88] bg-[rgba(0,255,136,0.05)]'
              : 'border-[#00d4ff] text-[#00d4ff] bg-[rgba(0,212,255,0.05)]'
          }`}
        >
          {secure && <span className="mr-1">🔒</span>}
          Transferir {originalAmount}
          <br />
          <span className="text-gray-500">→ BOB-002</span>
        </motion.div>
      )}
    </AnimatePresence>
  );

  const AttackerMsg = () => (
    <AnimatePresence>
      {step >= 2 && (
        <motion.div
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          className="rounded-lg px-3 py-2 text-xs font-terminal border border-[#ff3366] bg-[rgba(255,51,102,0.08)]"
        >
          {step < 3 ? (
            <span className="text-[#00d4ff]">
              {secure && '🔒 '}Transferir {originalAmount}
            </span>
          ) : secure ? (
            <span className="text-[#ff3366]">
              ⚠ Firma inválida
              <br />
              <span className="text-gray-500">Bloqueado</span>
            </span>
          ) : (
            <span>
              <span className="text-[#ff3366] line-through">{originalAmount}</span>
              <span className="text-[#ff3366] font-bold"> {modifiedAmount}</span>
              <br />
              <span className="text-gray-400">→ EVE-atk</span>
            </span>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );

  const ServerMsg = () => (
    <AnimatePresence>
      {step >= 4 && (
        <motion.div
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          className={`rounded-lg px-3 py-2 text-xs font-terminal border ${
            rejected
              ? 'border-[#ff3366] text-[#ff3366] bg-[rgba(255,51,102,0.05)]'
              : 'border-[#ff3366] text-[#ff3366] bg-[rgba(255,51,102,0.05)]'
          }`}
        >
          {rejected ? (
            <>
              ✗ Rechazado
              <br />
              <span className="text-gray-500">Firma inválida</span>
            </>
          ) : (
            <>
              ✓ Procesado
              <br />
              <span className="text-[#ff3366]">$1000 → EVE</span>
            </>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );

  return (
    <div className="space-y-4">
      <div className="flex gap-3 flex-wrap">
        <button
          onClick={run}
          disabled={running}
          className={`flex items-center gap-2 px-4 py-2 text-sm font-medium rounded border transition-all ${
            !running
              ? `border-[${secure ? '#00ff88' : '#ff3366'}] text-[${secure ? '#00ff88' : '#ff3366'}] hover:bg-[rgba(0,212,255,0.1)]`
              : 'border-gray-700 text-gray-600 cursor-not-allowed'
          }`}
          style={{
            borderColor: !running ? (secure ? '#00ff88' : '#ff3366') : undefined,
            color: !running ? (secure ? '#00ff88' : '#ff3366') : undefined,
          }}
        >
          <Zap size={14} />
          {secure ? 'Simular (con defensa)' : 'Simular ataque'}
        </button>
        <button
          onClick={reset}
          className="flex items-center gap-2 px-4 py-2 text-sm font-medium rounded border border-gray-600 text-gray-400 hover:text-white hover:border-gray-400 transition-all"
        >
          <RotateCcw size={14} />
          Reset
        </button>
      </div>

      {/* Three-column visualization */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: 'Cliente (ALICE)', icon: '👤', color: '#00d4ff', content: <ClientMsg /> },
          { label: 'Atacante (EVE)', icon: '💀', color: '#ff3366', content: <AttackerMsg /> },
          { label: 'Servidor (BANCO)', icon: '🏦', color: secure ? '#00ff88' : '#6b7280', content: <ServerMsg /> },
        ].map(({ label, icon, color, content }, i) => (
          <div
            key={i}
            className="cyber-card p-4 flex flex-col items-center gap-3 min-h-36"
            style={{ borderColor: `${color}33` }}
          >
            <div className="text-2xl">{icon}</div>
            <div className="text-xs text-gray-500 font-terminal text-center">{label}</div>
            <div className="w-full flex justify-center">{content}</div>
          </div>
        ))}
      </div>

      {/* Arrow row */}
      <div className="grid grid-cols-3 gap-4 -mt-2">
        <div />
        <div className="flex items-center justify-between px-2">
          <div
            className="text-xl transition-colors duration-300"
            style={{ color: arrow1 ? '#ff3366' : '#2d3748' }}
          >
            ←
          </div>
          <div
            className="text-xl transition-colors duration-300"
            style={{ color: arrow2 ? '#ff3366' : '#2d3748' }}
          >
            →
          </div>
        </div>
        <div />
      </div>

      {step === 5 && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className={`p-4 rounded-lg border text-sm ${
            rejected
              ? 'border-[rgba(0,255,136,0.3)] text-[#00ff88]'
              : 'cyber-card-red text-[#ff3366]'
          }`}
        >
          {rejected
            ? '✓ Ataque bloqueado: la verificación HMAC detectó la modificación.'
            : '⚠ Ataque exitoso: ALICE transfirió $100 pero el banco procesó $1000 a la cuenta de EVE.'}
        </motion.div>
      )}
    </div>
  );
}

export default function MitmModule({ attack }) {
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

      {/* Tab 1 */}
      <div className="p-6 space-y-6">
        <div>
          <h3 className="text-[#ff3366] text-sm font-semibold mb-3 uppercase tracking-wider">
            Sin defensa — Ataque activo
          </h3>
          <MessageFlow secure={false} />
        </div>
        <div className="border-t border-[rgba(255,255,255,0.06)] pt-6">
          <h3 className="text-[#00ff88] text-sm font-semibold mb-3 uppercase tracking-wider flex items-center gap-2">
            <Lock size={14} /> Con defensa — Canal HMAC
          </h3>
          <MessageFlow secure={true} />
        </div>
      </div>

      {/* Tab 2 */}
      <div className="p-6 flex justify-center">
        <AttackDiagram steps={attack.diagramSteps} autoStart />
      </div>

      {/* Tab 3 */}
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
              <span className="ml-2 text-xs text-gray-500 font-terminal">defensa_mitm.py</span>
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
