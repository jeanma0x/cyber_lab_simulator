import { useState, useRef, useCallback } from 'react';

export function useTerminal(code) {
  const [lines, setLines] = useState([]);
  const [isRunning, setIsRunning] = useState(false);
  const [isDone, setIsDone] = useState(false);
  const intervalRef = useRef(null);
  const indexRef = useRef(0);

  const start = useCallback(() => {
    if (isRunning) return;
    const allLines = (code || '').split('\n');
    setLines([]);
    setIsRunning(true);
    setIsDone(false);
    indexRef.current = 0;

    intervalRef.current = setInterval(() => {
      if (indexRef.current >= allLines.length) {
        clearInterval(intervalRef.current);
        setIsRunning(false);
        setIsDone(true);
        return;
      }
      const line = allLines[indexRef.current];
      setLines((prev) => [...prev, line]);
      indexRef.current += 1;
    }, 90);
  }, [code, isRunning]);

  const reset = useCallback(() => {
    clearInterval(intervalRef.current);
    setLines([]);
    setIsRunning(false);
    setIsDone(false);
    indexRef.current = 0;
  }, []);

  return { lines, isRunning, isDone, start, reset };
}
