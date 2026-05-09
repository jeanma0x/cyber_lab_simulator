const COLOR_MAP = {
  green: '#00ff88',
  cyan: '#00d4ff',
  red: '#ff3366',
};

export default function Terminal({ lines = [], color = 'green', showCursor = false, height = 'h-64' }) {
  const textColor = COLOR_MAP[color] || COLOR_MAP.green;

  return (
    <div className={`rounded-lg overflow-hidden border border-[rgba(0,212,255,0.2)] flex flex-col ${height}`}>
      {/* macOS-style header */}
      <div className="flex items-center gap-2 px-4 py-2 bg-[rgba(255,255,255,0.05)] border-b border-[rgba(0,212,255,0.1)] flex-shrink-0">
        <span className="w-3 h-3 rounded-full bg-[#ff5f57]" />
        <span className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
        <span className="w-3 h-3 rounded-full bg-[#28c840]" />
        <span className="ml-2 text-xs text-gray-500 font-terminal">terminal</span>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4 bg-[#060a14]">
        {lines.length === 0 ? (
          <span className="text-gray-600 font-terminal text-sm">
            {showCursor ? <span className="cursor-blink" style={{ color: textColor }} /> : '$ _'}
          </span>
        ) : (
          <div className="font-terminal text-sm leading-relaxed">
            {lines.map((line, i) => (
              <div key={i} style={{ color: line.startsWith('#') ? '#6b7280' : textColor }}>
                {line || ' '}
              </div>
            ))}
            {showCursor && <span className="cursor-blink" style={{ color: textColor }} />}
          </div>
        )}
      </div>
    </div>
  );
}
