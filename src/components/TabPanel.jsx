import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export function Tabs({ tabs, defaultTab = 0, children }) {
  const [active, setActive] = useState(defaultTab);

  return (
    <div className="flex flex-col gap-0 h-full">
      {/* Tab bar */}
      <div className="flex border-b border-[rgba(0,212,255,0.15)] flex-shrink-0">
        {tabs.map((tab, i) => (
          <button
            key={i}
            onClick={() => setActive(i)}
            className={`px-5 py-3 text-sm font-medium transition-colors relative ${
              active === i
                ? 'text-[#00d4ff]'
                : 'text-gray-500 hover:text-gray-300'
            }`}
          >
            {tab}
            {active === i && (
              <motion.div
                layoutId="tab-underline"
                className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#00d4ff]"
              />
            )}
          </button>
        ))}
      </div>

      {/* Tab content */}
      <div className="flex-1 overflow-y-auto min-h-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.2 }}
            className="h-full"
          >
            {children[active]}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
