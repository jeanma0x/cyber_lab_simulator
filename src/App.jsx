import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import DefaultModule from './components/attacks/DefaultModule';
import PhishingModule from './components/attacks/PhishingModule';
import DosModule from './components/attacks/DosModule';
import MitmModule from './components/attacks/MitmModule';
import { ATTACKS, getAttackById } from './data/attacks';
import './styles/globals.css';

const BOOT_LINES = [
  'Iniciando CYBER LAB SIMULATOR v1.0...',
  'Cargando módulos de seguridad...',
  'Verificando entorno aislado...',
  'Montando simulaciones educativas...',
  '[OK] Sistema listo. Entorno seguro confirmado.',
  'CYBER LAB SIMULATOR — LISTO',
];

function BootSequence({ onDone }) {
  const [lines, setLines] = useState([]);
  const [finishing, setFinishing] = useState(false);
  const indexRef = useRef(0);

  useEffect(() => {
    const interval = setInterval(() => {
      if (indexRef.current >= BOOT_LINES.length) {
        clearInterval(interval);
        setTimeout(() => { setFinishing(true); onDone(); }, 800);
        return;
      }
      const line = BOOT_LINES[indexRef.current];
      indexRef.current += 1;
      setLines((prev) => [...prev, line]);
    }, 320);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 bg-[#0a0e1a] flex items-center justify-center z-50">
      <div className="w-full max-w-xl px-8">
        <div className="mb-8 font-terminal text-[#00d4ff] text-xs opacity-50 tracking-widest uppercase">
          Sistemas Operativos — Laboratorio 16
        </div>
        <div className="space-y-2">
          {lines.map((line, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.15 }}
              className={`font-terminal text-sm ${
                line.startsWith('[OK]')
                  ? 'text-[#00ff88]'
                  : line.startsWith('CYBER LAB')
                  ? 'text-[#00d4ff] font-bold text-lg mt-4'
                  : 'text-gray-400'
              }`}
            >
              {line}
            </motion.div>
          ))}
          {!finishing && (
            <span className="cursor-blink text-[#00d4ff] inline-block" />
          )}
        </div>
      </div>
    </div>
  );
}

function getModule(attack) {
  switch (attack.id) {
    case 'phishing':
      return <PhishingModule key={attack.id} attack={attack} />;
    case 'dos':
      return <DosModule key={attack.id} attack={attack} />;
    case 'mitm':
      return <MitmModule key={attack.id} attack={attack} />;
    default:
      return <DefaultModule key={attack.id} attack={attack} />;
  }
}

export default function App() {
  const [booted, setBooted] = useState(false);
  const [activeId, setActiveId] = useState(ATTACKS[0].id);
  const activeAttack = getAttackById(activeId);

  return (
    <>
      <AnimatePresence>
        {!booted && (
          <motion.div exit={{ opacity: 0 }} transition={{ duration: 0.5 }}>
            <BootSequence onDone={() => setBooted(true)} />
          </motion.div>
        )}
      </AnimatePresence>

      {booted && (
        <div className="flex flex-col md:flex-row h-screen overflow-hidden bg-[#0a0e1a]">
          <Sidebar activeId={activeId} onSelect={setActiveId} />

          <div className="flex flex-col flex-1 min-w-0 min-h-0">
            <Header attack={activeAttack} />

            <main className="flex-1 overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeId}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.15 }}
                  className="h-full"
                >
                  {getModule(activeAttack)}
                </motion.div>
              </AnimatePresence>
            </main>
          </div>
        </div>
      )}
    </>
  );
}
