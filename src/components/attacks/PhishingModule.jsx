import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, Lock } from 'lucide-react';
import { Tabs } from '../TabPanel';
import AttackDiagram from '../AttackDiagram';
import { useTerminal } from '../../hooks/useTerminal';

function FakeLoginForm({ onCapture }) {
  const [user, setUser] = useState('');
  const [pass, setPass] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!user || !pass) return;
    setSubmitted(true);
    onCapture(user, pass);
  };

  return (
    <div className="bg-white rounded-lg shadow-2xl p-8 w-full max-w-sm">
      {/* Bank logo */}
      <div className="text-center mb-6">
        <div className="text-3xl mb-1">🏦</div>
        <div className="text-[#003087] font-bold text-xl">BancoSeguro</div>
        <div className="text-gray-500 text-xs mt-1">Banca en línea segura</div>
      </div>

      {submitted ? (
        <div className="text-center py-4">
          <div className="text-green-600 text-sm">Verificando credenciales...</div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-gray-700 text-xs font-semibold mb-1 uppercase tracking-wide">
              Usuario o RUT
            </label>
            <input
              type="text"
              value={user}
              onChange={(e) => setUser(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded text-gray-800 text-sm focus:outline-none focus:border-blue-500"
              placeholder="usuario123"
            />
          </div>
          <div>
            <label className="block text-gray-700 text-xs font-semibold mb-1 uppercase tracking-wide">
              Contraseña
            </label>
            <input
              type="password"
              value={pass}
              onChange={(e) => setPass(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded text-gray-800 text-sm focus:outline-none focus:border-blue-500"
              placeholder="••••••••"
            />
          </div>
          <button
            type="submit"
            className="w-full bg-[#003087] text-white py-2.5 rounded text-sm font-semibold hover:bg-[#002070] transition-colors"
          >
            Iniciar Sesión
          </button>
        </form>
      )}

      <div className="mt-4 flex items-center justify-center gap-1 text-gray-400 text-xs">
        <Lock size={10} />
        Conexión segura SSL — bancoseguro-login.com
      </div>
    </div>
  );
}

function AttackerConsole({ credentials }) {
  return (
    <div className="rounded-lg overflow-hidden border border-[rgba(255,51,102,0.3)] flex flex-col h-full min-h-64">
      <div className="flex items-center gap-2 px-4 py-2 bg-[rgba(255,51,102,0.08)] border-b border-[rgba(255,51,102,0.2)] flex-shrink-0">
        <span className="w-3 h-3 rounded-full bg-[#ff5f57]" />
        <span className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
        <span className="w-3 h-3 rounded-full bg-[#28c840]" />
        <span className="ml-2 text-xs text-gray-500 font-terminal">servidor_atacante.py</span>
      </div>
      <div className="flex-1 p-4 bg-[#060a14] font-terminal text-sm">
        {credentials.length === 0 ? (
          <div className="text-gray-600">
            {'>'} Esperando credenciales...
            <span className="cursor-blink text-[#ff3366]" />
          </div>
        ) : (
          <div className="space-y-1">
            <div className="text-gray-500">{'>'} Escuchando en 0.0.0.0:8080...</div>
            <div className="text-gray-500">{'>'} Víctima conectada desde 192.168.1.x</div>
            <div className="text-[#ff3366] font-bold mt-3">
              [!] CREDENCIALES CAPTURADAS:
            </div>
            {credentials.map((c, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: i * 0.15 }}
                className="ml-2 text-[#ff3366]"
              >
                <div>
                  {'>'} timestamp: {new Date().toLocaleTimeString()}
                </div>
                <div>
                  {'>'} usuario: <span className="text-white">{c.user}</span>
                </div>
                <div>
                  {'>'} contrasena: <span className="text-white">{c.pass}</span>
                </div>
                <div>
                  {'>'} ip_victima: <span className="text-yellow-400">192.168.1.{Math.floor(Math.random()*254)+1}</span>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default function PhishingModule({ attack }) {
  const [credentials, setCredentials] = useState([]);
  const [captured, setCaptured] = useState(false);

  const handleCapture = (user, pass) => {
    setCredentials((prev) => [...prev, { user, pass }]);
    setCaptured(true);
  };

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
      <div className="p-6 space-y-4">
        <p className="text-sm text-gray-400">
          Completa el formulario de login a la izquierda. Observa cómo las credenciales
          llegan al servidor del atacante en tiempo real.
        </p>

        {captured && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            className="cyber-card-red p-3 text-sm text-[#ff3366]"
          >
            ⚠ Credenciales capturadas por el atacante. El usuario fue redirigido al sitio real.
          </motion.div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Left: fake form */}
          <div>
            <p className="text-xs text-gray-500 mb-3 font-terminal uppercase tracking-wider">
              página falsa (víctima ve esto)
            </p>
            <div className="flex justify-center bg-[#f0f4f8] rounded-lg p-6 min-h-64">
              <FakeLoginForm onCapture={handleCapture} />
            </div>
          </div>

          {/* Right: attacker console */}
          <div>
            <p className="text-xs text-gray-500 mb-3 font-terminal uppercase tracking-wider">
              consola del atacante
            </p>
            <AttackerConsole credentials={credentials} />
          </div>
        </div>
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
              <span className="ml-2 text-xs text-gray-500 font-terminal">detector_phishing.py</span>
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
