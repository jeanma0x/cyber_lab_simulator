import { ATTACKS } from '../data/attacks';

const SEVERITY_DOT = {
  critical: '#ff3366',
  high: '#ff8c00',
  medium: '#ffd700',
};

export default function Sidebar({ activeId, onSelect }) {
  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden md:flex flex-col w-60 flex-shrink-0 border-r border-[rgba(0,212,255,0.12)] bg-[#070b16]">
        <div className="px-5 py-5 border-b border-[rgba(0,212,255,0.12)]">
          <div className="font-terminal text-xs text-[#00d4ff] uppercase tracking-widest">
            Cyber Lab
          </div>
          <div className="font-terminal text-xs text-gray-600 mt-0.5">
            Simulator v1.0
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto py-3">
          {ATTACKS.map((attack) => {
            const isActive = attack.id === activeId;
            return (
              <button
                key={attack.id}
                onClick={() => onSelect(attack.id)}
                className={`w-full text-left px-4 py-3 flex items-start gap-3 transition-all ${
                  isActive
                    ? 'bg-[rgba(0,212,255,0.07)] border-l-2 border-[#00d4ff]'
                    : 'border-l-2 border-transparent hover:bg-[rgba(255,255,255,0.03)]'
                }`}
              >
                <span
                  className="w-2 h-2 rounded-full mt-1.5 flex-shrink-0"
                  style={{ backgroundColor: SEVERITY_DOT[attack.severity] }}
                />
                <div>
                  <div
                    className={`text-sm font-medium ${
                      isActive ? 'text-white' : 'text-gray-400'
                    }`}
                  >
                    {attack.name}
                  </div>
                  <div className="text-xs text-gray-600 mt-0.5">{attack.subtitle}</div>
                </div>
              </button>
            );
          })}
        </nav>

        <div className="px-5 py-4 border-t border-[rgba(0,212,255,0.12)]">
          <div className="text-xs text-gray-700 font-terminal leading-relaxed">
            Solo fines educativos.
            <br />
            Entorno seguro aislado.
          </div>
        </div>
      </aside>

      {/* Mobile pills row */}
      <div className="md:hidden flex gap-2 overflow-x-auto px-4 py-3 border-b border-[rgba(0,212,255,0.12)] bg-[#070b16] flex-shrink-0">
        {ATTACKS.map((attack) => {
          const isActive = attack.id === activeId;
          return (
            <button
              key={attack.id}
              onClick={() => onSelect(attack.id)}
              className={`flex-shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border transition-all ${
                isActive
                  ? 'border-[#00d4ff] text-[#00d4ff] bg-[rgba(0,212,255,0.1)]'
                  : 'border-gray-700 text-gray-500 hover:border-gray-500'
              }`}
            >
              <span
                className="w-1.5 h-1.5 rounded-full"
                style={{ backgroundColor: SEVERITY_DOT[attack.severity] }}
              />
              {attack.name}
            </button>
          );
        })}
      </div>
    </>
  );
}
