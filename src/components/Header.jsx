import { Shield } from 'lucide-react';

const SEVERITY_LABEL = { critical: 'Crítico', high: 'Alto', medium: 'Medio' };
const SEVERITY_COLOR = {
  critical: { bg: 'rgba(255,51,102,0.15)', border: 'rgba(255,51,102,0.4)', text: '#ff3366' },
  high: { bg: 'rgba(255,140,0,0.15)', border: 'rgba(255,140,0,0.4)', text: '#ff8c00' },
  medium: { bg: 'rgba(255,215,0,0.15)', border: 'rgba(255,215,0,0.4)', text: '#ffd700' },
};

const STATUS_CONFIG = {
  idle: { label: 'Inactivo', color: '#6b7280' },
  attacking: { label: 'Atacando...', color: '#ff3366' },
  attacked: { label: 'Comprometido', color: '#ff8c00' },
  defending: { label: 'Defendiendo...', color: '#ffd700' },
  defended: { label: 'Defendido', color: '#00ff88' },
};

export default function Header({ attack }) {
  if (!attack) return null;

  const sev = SEVERITY_COLOR[attack.severity] || SEVERITY_COLOR.medium;

  return (
    <header className="flex items-center gap-4 px-6 py-4 border-b border-[rgba(0,212,255,0.12)] bg-[#070b16] flex-shrink-0">
      <Shield size={18} className="text-[#00d4ff] flex-shrink-0" />

      <div className="flex-1 min-w-0">
        <h1 className="text-white font-semibold text-base leading-none truncate">
          {attack.name}
        </h1>
        <p className="text-gray-600 text-xs mt-0.5 truncate">{attack.subtitle}</p>
      </div>

      <div
        className="flex items-center gap-1.5 px-2.5 py-1 rounded border text-xs font-medium flex-shrink-0"
        style={{ background: sev.bg, borderColor: sev.border, color: sev.text }}
      >
        {SEVERITY_LABEL[attack.severity]}
      </div>
    </header>
  );
}
