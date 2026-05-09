import { useState, useCallback, useEffect } from 'react';
import { useTerminal } from './useTerminal';

export function useSimulation(attackCode, defenseCode) {
  const [status, setStatus] = useState('idle');
  const attackTerminal = useTerminal(attackCode);
  const defenseTerminal = useTerminal(defenseCode);

  // Advance idle→attacking→attacked via isDone
  useEffect(() => {
    if (status === 'attacking' && attackTerminal.isDone) {
      setStatus('attacked');
    }
  }, [status, attackTerminal.isDone]);

  useEffect(() => {
    if (status === 'defending' && defenseTerminal.isDone) {
      setStatus('defended');
    }
  }, [status, defenseTerminal.isDone]);

  const runAttack = useCallback(() => {
    if (status !== 'idle') return;
    defenseTerminal.reset();
    setStatus('attacking');
    attackTerminal.start();
  }, [status, attackTerminal, defenseTerminal]);

  const runDefense = useCallback(() => {
    if (status !== 'attacked') return;
    setStatus('defending');
    defenseTerminal.start();
  }, [status, defenseTerminal]);

  const reset = useCallback(() => {
    attackTerminal.reset();
    defenseTerminal.reset();
    setStatus('idle');
  }, [attackTerminal, defenseTerminal]);

  return {
    status,
    attackLines: attackTerminal.lines,
    defenseLines: defenseTerminal.lines,
    isAttacking: attackTerminal.isRunning,
    isDefending: defenseTerminal.isRunning,
    runAttack,
    runDefense,
    reset,
  };
}
