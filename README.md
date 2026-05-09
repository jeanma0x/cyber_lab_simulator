# Cyber Lab Simulator

Herramienta educativa interactiva de ciberseguridad para el **Laboratorio 16 de Sistemas Operativos**. Simula 7 tipos de ciberataques en un entorno completamente aislado, sin backend ni conexiones reales.

---

## Instalación y ejecución

```bash
# Clonar el repositorio
git clone https://github.com/jeanma0x/cyber_lab_simulator.git
cd cyber_lab_simulator

# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev
```

Abrir `http://localhost:5173` en el navegador.

```bash
# Build de producción
npm run build
```

---

## Stack tecnológico

| Tecnología | Versión | Uso |
|---|---|---|
| React | 18 | UI y estado de componentes |
| Vite | 8 | Bundler y dev server |
| Tailwind CSS | 3 | Estilos utilitarios |
| Framer Motion | latest | Animaciones y transiciones |
| Lucide React | latest | Íconos |

---

## Estructura del proyecto

```
src/
├── main.jsx                          # Entry point
├── App.jsx                           # Root: boot sequence + routing
├── data/
│   └── attacks.js                    # Fuente de verdad: 7 ataques con código Python
├── hooks/
│   ├── useTerminal.js                # Efecto typewriter línea por línea
│   └── useSimulation.js             # Máquina de estados ataque → defensa
├── components/
│   ├── Sidebar.jsx                   # Navegación lateral (desktop) / pills (móvil)
│   ├── Header.jsx                    # Barra superior con nombre y severidad
│   ├── Terminal.jsx                  # Terminal reutilizable estilo macOS
│   ├── AttackDiagram.jsx             # Diagrama SVG animado de flujo de ataque
│   ├── TabPanel.jsx                  # Tabs con animación Framer Motion
│   └── attacks/
│       ├── DefaultModule.jsx         # Layout genérico (4 tabs)
│       ├── PhishingModule.jsx        # Formulario falso + consola atacante
│       ├── DosModule.jsx             # Contador de requests + barra de carga
│       └── MitmModule.jsx            # Animación 3 columnas Cliente/Atacante/Servidor
└── styles/
    └── globals.css                   # Variables, @keyframes, Tailwind base
```

---

## Módulos de ataque

### 1. Malware — `DefaultModule`
Simula un programa con doble funcionalidad: aparenta ser legítimo pero ejecuta código oculto que exfiltra 6 archivos sensibles. El terminal muestra el proceso de exfiltración en tiempo real con `malware_simulado.py`. La defensa ejecuta `detector_basico.py` que analiza patrones de comportamiento y hashes.

### 2. Ransomware — `DefaultModule`
Demuestra el cifrado AES de archivos con la biblioteca `cryptography.fernet`. El código `ransomware_simulado.py` genera una clave, cifra archivos con extensión `.locked` y crea una nota de rescate. La defensa (`backup_y_recuperacion.py`) implementa la estrategia 3-2-1 y restaura desde backup sin pagar rescate.

### 3. Phishing — `PhishingModule` (layout propio)
Layout dividido en dos columnas:
- **Izquierda:** formulario de login falso estilizado como banco real con SSL falso
- **Derecha:** consola del atacante que captura credenciales en tiempo real al hacer submit

El código `servidor_phishing.py` muestra cómo se implementa un servidor HTTP que intercepta POST de credenciales.

### 4. DoS / DDoS — `DosModule` (layout propio)
Tres secciones interactivas:
- Contador de requests (0/50) con setInterval cada 100ms
- Barra de carga del servidor (proporcional)
- Estado del servidor: 🟢 En línea → 🟡 Degradado → 🔴 Fuera de línea

El `rate_limiter.py` demuestra cómo el rate limiting bloquea IPs atacantes preservando el tráfico legítimo.

### 5. Man-in-the-Middle — `MitmModule` (layout propio)
Visualización con 3 columnas animadas (Cliente / Atacante / Servidor). Un mensaje de transferencia bancaria viaja de izquierda a derecha: el atacante intercepta, modifica el monto de $100 a $1000, y reenvía al servidor. La defensa demuestra verificación HMAC-SHA256 que detecta la modificación y rechaza la transacción.

### 6. SQL Injection — `DefaultModule`
El código `sqli_simulado.py` muestra la diferencia entre concatenación directa (vulnerable) y prepared statements (seguros). Se incluyen tres vectores de ataque: login bypass con `' OR '1'='1`, UNION injection para extraer toda la tabla de usuarios, y validación de entrada.

### 7. Fuerza Bruta — `DefaultModule`
Simula un ataque de diccionario contra hashes MD5. Muestra cada intento con ✗ hasta encontrar `abc123` con ✓. La defensa (`defensa_fuerza_bruta.py`) implementa account lockout con bloqueo exponencial: 3 intentos → bloqueo de 30s, 4 intentos → 60s, etc.

---

## Hooks personalizados

### `useTerminal(code)`
Recibe un string de código Python y expone:
```js
{ lines, isRunning, isDone, start, reset }
```
Escribe línea por línea con 90ms de delay usando `setInterval`. El valor de cada línea se captura antes del incremento del índice para evitar race conditions con el closure del ref.

### `useSimulation(attackCode, defenseCode)`
Máquina de estados completa para el flujo de simulación:
```
idle → attacking → attacked → defending → defended
```
Coordina internamente dos instancias de `useTerminal`. Los avances de estado se manejan con `useEffect` que observa `isDone` de cada terminal.

---

## Arquitectura de componentes

```
App
├── BootSequence (inline en App.jsx)
├── Sidebar
├── Header
└── [módulo según attack.id]
    ├── DefaultModule      → Malware, Ransomware, SQLi, Fuerza Bruta
    ├── PhishingModule     → Phishing
    ├── DosModule          → DoS/DDoS
    └── MitmModule         → Man-in-the-Middle
```

Cada módulo recibe el objeto `attack` completo desde `data/attacks.js` y renderiza 4 tabs: **Descripción**, **Simulación**, **Diagrama**, **Defensa**.

---

## Paleta de colores

| Variable | Valor | Uso |
|---|---|---|
| `cyber-bg` | `#0a0e1a` | Fondo principal |
| `cyber-cyan` | `#00d4ff` | Acento principal, bordes activos |
| `cyber-red` | `#ff3366` | Peligro, ataques, errores |
| `cyber-green` | `#00ff88` | Éxito, defensa, estado seguro |
| `cyber-orange` | `#ff8c00` | Severidad alta |
| `cyber-yellow` | `#ffd700` | Severidad media |

---

## Notas de seguridad

> Todo el código Python incluido es **únicamente con fines educativos** y se ejecuta como texto en el frontend — no realiza ninguna operación real de red, cifrado ni acceso a archivos del sistema. El simulador no tiene backend ni conexiones externas.

---

## Laboratorio — Universidad del Valle de Guatemala

**Curso:** Sistemas Operativos
**Laboratorio:** 16 — Ciberseguridad
**Entorno:** Simulación educativa aislada
