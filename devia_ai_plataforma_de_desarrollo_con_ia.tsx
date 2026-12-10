import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  Sparkles, Code2, Play, Download, Plus, Folder, FileCode, FileText,
  Trash2, Edit3, Save, History, Settings, User, LogOut, Send, Paperclip,
  Terminal, Eye, Layers, Cpu, Zap, CheckCircle2, AlertTriangle, RefreshCw,
  Search, ChevronRight, ChevronDown, X, Copy, Check, Wand2, Bug, BookOpen,
  Layout, Smartphone, Gamepad2, Database, ShoppingCart, ShieldCheck,
  Menu, ArrowRight, Globe, Lock, Mail, KeyRound, RotateCcw, FilePlus2,
  ExternalLink, Maximize2, Minimize2, Sparkle
} from 'lucide-react';

// Firebase Imports
import { initializeApp } from 'firebase/app';
import {
  getAuth,
  signInAnonymously,
  signInWithCustomToken,
  onAuthStateChanged,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  sendPasswordResetEmail,
  updateProfile,
  signOut
} from 'firebase/auth';
import {
  getFirestore,
  doc,
  setDoc,
  updateDoc,
  deleteDoc,
  onSnapshot,
  collection
} from 'firebase/firestore';

// ============================================================================
// 1. INICIALIZACIÓN DE FIREBASE Y CONFIGURACIÓN GLOBAL
// ============================================================================
const firebaseConfig = typeof __firebase_config !== 'undefined'
  ? JSON.parse(__firebase_config)
  : { apiKey: "demo-key", authDomain: "demo.firebaseapp.com", projectId: "demo-project" };

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const appId = typeof __app_id !== 'undefined' ? __app_id : 'devia-ai-platform';

// ============================================================================
// 2. PLANTILLAS INICIALES Y EJEMPLOS DE PROYECTOS
// ============================================================================
const STARTER_EXAMPLES = [
  {
    id: 'ecommerce-futurista',
    title: 'E-Commerce Futurista con Carrito',
    category: 'Web App',
    icon: ShoppingCart,
    color: 'from-blue-500 to-cyan-400',
    description: 'Tienda online moderna con catálogo interactivo, filtros, carrito funcional y pasarela de pago simulada.',
    prompt: 'Crea una tienda online futurista de tecnología llamada NEBULA STORE con catálogo de productos, filtros por categoría, carrito de compras lateral interactivo con cálculo de impuestos y modal de pago.'
  },
  {
    id: 'arcade-espacial',
    title: 'Juego Arcade Espacial en Canvas',
    category: 'Videojuego 2D',
    icon: Gamepad2,
    color: 'from-violet-600 to-fuchsia-500',
    description: 'Videojuego completo en HTML5 Canvas con nave espacial, disparos láser, asteroides, partículas y puntuación.',
    prompt: 'Desarrolla un videojuego arcade espacial en HTML5 Canvas llamado VOID DEFENDER con controles de teclado y táctiles, disparos láser, oleadas de enemigos, sistema de partículas, vidas y puntuación máxima.'
  },
  {
    id: 'dashboard-admin',
    title: 'Dashboard Financiero & Préstamos',
    category: 'Sistema Admin',
    icon: Layout,
    color: 'from-emerald-500 to-teal-400',
    description: 'Panel administrativo con métricas en tiempo real, simulador de cuotas, tabla de clientes y gráficos dinámicos.',
    prompt: 'Crea un sistema administrativo financiero con métricas KPI, gráficos interactivos en SVG/Canvas, calculadora de préstamos y cuotas, y tabla de gestión de clientes con búsqueda.'
  },
  {
    id: 'saas-landing',
    title: 'Landing Page SaaS con Animaciones',
    category: 'UI/UX',
    icon: Sparkles,
    color: 'from-indigo-500 to-purple-500',
    description: 'Página de aterrizaje tecnológica con efectos glassmorphism, precios interactivos y formulario de registro.',
    prompt: 'Diseña una landing page ultra moderna para una startup de ciberseguridad llamada AEGIS CLOUD con efectos glassmorphism, tabla de precios mensual/anual, FAQ interactivo y demo visual.'
  },
  {
    id: 'gestor-db',
    title: 'Explorador & Gestor SQL/NoSQL',
    category: 'API & DB',
    icon: Database,
    color: 'from-amber-500 to-orange-500',
    description: 'Interfaz visual de base de datos con editor de consultas, esquema relacional y exportación JSON/SQL.',
    prompt: 'Crea un gestor visual de bases de datos en la nube con esquema de tablas, consola interactiva de consultas SQL simuladas, visor de registros JSON y generador de esquemas SQL.'
  },
  {
    id: 'app-finanzas',
    title: 'App Móvil de Finanzas Personales',
    category: 'App Móvil',
    icon: Smartphone,
    color: 'from-pink-500 to-rose-500',
    description: 'Aplicación responsive estilo móvil para control de gastos, presupuestos mensuales y metas de ahorro.',
    prompt: 'Construye una aplicación web móvil de finanzas personales con registro de ingresos y gastos, barras de progreso de presupuesto por categoría, tarjetas virtuales y resumen mensual.'
  }
];

const DEFAULT_PROJECT_FILES = {
  'index.html': `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>DEVIA AI - Proyecto Nuevo</title>
  <link rel="stylesheet" href="styles.css" />
</head>
<body>
  <div class="container">
    <div class="badge">GENERADO POR DEVIA AI</div>
    <h1>Tu próximo gran software comienza aquí</h1>
    <p>Describe en el chat qué deseas construir o modificar. DEVIA AI generará la arquitectura, interfaz y lógica en tiempo real.</p>
    <button id="actionBtn" class="btn-primary">Probar Interactividad</button>
    <div id="status" class="status-box"></div>
  </div>
  <script src="app.js"></script>
</body>
</html>`,
  'styles.css': `* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
}

body {
  background: radial-gradient(circle at top right, #1a103c, #050508 60%);
  color: #ffffff;
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem;
}

.container {
  max-width: 640px;
  text-align: center;
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(139, 92, 246, 0.25);
  backdrop-filter: blur(16px);
  padding: 3rem 2rem;
  border-radius: 24px;
  box-shadow: 0 25px 60px rgba(0, 0, 0, 0.6), 0 0 40px rgba(59, 130, 246, 0.15);
}

.badge {
  display: inline-block;
  padding: 6px 14px;
  border-radius: 999px;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.12em;
  background: linear-gradient(90deg, rgba(59,130,246,0.2), rgba(139,92,246,0.2));
  border: 1px solid rgba(139, 92, 246, 0.4);
  color: #c4b5fd;
  margin-bottom: 1.5rem;
}

h1 {
  font-size: 2.25rem;
  font-weight: 800;
  line-height: 1.15;
  margin-bottom: 1rem;
  background: linear-gradient(135deg, #ffffff 30%, #93c5fd 70%, #c4b5fd 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

p {
  color: #9ca3af;
  font-size: 1rem;
  line-height: 1.6;
  margin-bottom: 2rem;
}

.btn-primary {
  background: linear-gradient(135deg, #3b82f6, #8b5cf6);
  color: white;
  border: none;
  padding: 14px 28px;
  font-size: 0.95rem;
  font-weight: 600;
  border-radius: 12px;
  cursor: pointer;
  transition: transform 0.2s, box-shadow 0.2s;
  box-shadow: 0 8px 25px rgba(139, 92, 246, 0.4);
}

.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 12px 32px rgba(59, 130, 246, 0.55);
}

.status-box {
  margin-top: 1.5rem;
  font-size: 0.9rem;
  color: #60a5fa;
  min-height: 24px;
}`,
  'app.js': `document.addEventListener('DOMContentLoaded', () => {
  const btn = document.getElementById('actionBtn');
  const status = document.getElementById('status');
  let clicks = 0;

  if (btn && status) {
    btn.addEventListener('click', () => {
      clicks++;
      status.textContent = \`⚡ Entorno Sandbox activo — Interacción #\${clicks} ejecutada correctamente.\`;
      console.log('DEVIA AI Sandbox event:', { clicks, timestamp: new Date().toISOString() });
    });
  }
});`,
  'README.md': `# Proyecto generado por DEVIA AI

Este espacio de trabajo incluye arquitectura multi-archivo con vista previa en vivo en un entorno Sandbox aislado.

## Estructura
- \`index.html\`: Estructura principal y punto de entrada.
- \`styles.css\`: Estilos visuales y diseño responsivo.
- \`app.js\`: Lógica interactiva del cliente.
`
};

// ============================================================================
// 3. UTILIDAD DE EXPORTACIÓN ZIP SIN DEPENDENCIAS EXTERNAS (CRC32 + STORE)
// ============================================================================
function createZipBlob(filesMap) {
  const encoder = new TextEncoder();
  const crcTable = new Uint32Array(256);
  for (let i = 0; i < 256; i++) {
    let c = i;
    for (let k = 0; k < 8; k++) {
      c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1);
    }
    crcTable[i] = c;
  }

  function crc32(buf) {
    let crc = -1;
    for (let i = 0; i < buf.length; i++) {
      crc = (crc >>> 8) ^ crcTable[(crc ^ buf[i]) & 0xFF];
    }
    return (crc ^ -1) >>> 0;
  }

  const fileEntries = Object.entries(filesMap);
  const localParts = [];
  const centralParts = [];
  let offset = 0;

  for (const [filename, content] of fileEntries) {
    const nameBytes = encoder.encode(filename);
    const dataBytes = encoder.encode(typeof content === 'string' ? content : JSON.stringify(content, null, 2));
    const crc = crc32(dataBytes);

    // Local File Header (30 bytes + name)
    const localHeader = new Uint8Array(30 + nameBytes.length);
    const lv = new DataView(localHeader.buffer);
    lv.setUint32(0, 0x04034b50, true);
    lv.setUint16(4, 20, true);
    lv.setUint16(6, 0x0800, true); // UTF-8
    lv.setUint16(8, 0, true); // Store
    lv.setUint16(10, 0, true);
    lv.setUint16(12, 0, true);
    lv.setUint32(14, crc, true);
    lv.setUint32(18, dataBytes.length, true);
    lv.setUint32(22, dataBytes.length, true);
    lv.setUint16(26, nameBytes.length, true);
    lv.setUint16(28, 0, true);
    localHeader.set(nameBytes, 30);

    localParts.push(localHeader, dataBytes);

    // Central Directory Header (46 bytes + name)
    const centralHeader = new Uint8Array(46 + nameBytes.length);
    const cv = new DataView(centralHeader.buffer);
    cv.setUint32(0, 0x02014b50, true);
    cv.setUint16(4, 20, true);
    cv.setUint16(6, 20, true);
    cv.setUint16(8, 0x0800, true);
    cv.setUint16(10, 0, true);
    cv.setUint16(12, 0, true);
    cv.setUint16(14, 0, true);
    cv.setUint32(16, crc, true);
    cv.setUint32(20, dataBytes.length, true);
    cv.setUint32(24, dataBytes.length, true);
    cv.setUint16(28, nameBytes.length, true);
    cv.setUint16(30, 0, true);
    cv.setUint16(32, 0, true);
    cv.setUint16(34, 0, true);
    cv.setUint16(36, 0, true);
    cv.setUint32(38, 0, true);
    cv.setUint32(42, offset, true);
    centralHeader.set(nameBytes, 46);

    centralParts.push(centralHeader);
    offset += localHeader.length + dataBytes.length;
  }

  const centralSize = centralParts.reduce((acc, part) => acc + part.length, 0);
  const eocd = new Uint8Array(22);
  const ev = new DataView(eocd.buffer);
  ev.setUint32(0, 0x06054b50, true);
  ev.setUint16(4, 0, true);
  ev.setUint16(6, 0, true);
  ev.setUint16(8, fileEntries.length, true);
  ev.setUint16(10, fileEntries.length, true);
  ev.setUint32(12, centralSize, true);
  ev.setUint32(16, offset, true);
  ev.setUint16(20, 0, true);

  return new Blob([...localParts, ...centralParts, eocd], { type: 'application/zip' });
}

// ============================================================================
// 4. LOGOTIPO SVG DE DEVIA AI
// ============================================================================
function DeviaLogo({ size = 'md', onClick }) {
  const dimensions = size === 'sm' ? 'w-7 h-7' : size === 'lg' ? 'w-11 h-11' : 'w-9 h-9';
  const textSize = size === 'sm' ? 'text-base' : size === 'lg' ? 'text-2xl' : 'text-xl';

  return (
    <button
      onClick={onClick}
      className="flex items-center gap-2.5 group focus:outline-none text-left"
    >
      <div className={`relative ${dimensions} flex items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 via-indigo-600 to-violet-600 p-[1px] shadow-lg shadow-violet-600/25 group-hover:shadow-blue-500/40 transition-all duration-300`}>
        <div className="w-full h-full bg-[#09090F] rounded-[11px] flex items-center justify-center relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/20 to-violet-500/20 opacity-80 group-hover:opacity-100 transition-opacity" />
          <svg viewBox="0 0 32 32" className="w-5 h-5 relative z-10" fill="none">
            <path
              d="M7 6H15.5C21.299 6 26 10.701 26 16.5C26 22.299 21.299 27 15.5 27H7V6Z"
              stroke="url(#devia_grad)"
              strokeWidth="2.8"
              strokeLinejoin="round"
            />
            <path
              d="M12.5 12L17.5 16.5L12.5 21"
              stroke="#60A5FA"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="21" cy="11" r="1.8" fill="#A78BFA" />
            <defs>
              <linearGradient id="devia_grad" x1="7" y1="6" x2="26" y2="27" gradientUnits="userSpaceOnUse">
                <stop stopColor="#3B82F6" />
                <stop offset="1" stopColor="#8B5CF6" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>
      <div className="flex flex-col">
        <span className={`${textSize} font-extrabold tracking-tight text-white flex items-center gap-1.5`}>
          DEVIA <span className="bg-gradient-to-r from-blue-400 to-violet-400 bg-clip-text text-transparent">AI</span>
        </span>
        {size !== 'sm' && (
          <span className="text-[10px] uppercase tracking-[0.2em] text-slate-400 font-medium -mt-1">
            Software Architect
          </span>
        )}
      </div>
    </button>
  );
}

// ============================================================================
// 5. RENDERIZADOR DE MARKDOWN Y BLOQUES DE CÓDIGO EN EL CHAT
// ============================================================================
function FormattedMessage({ content }) {
  const [copiedIdx, setCopiedIdx] = useState(null);

  const handleCopy = (code, idx) => {
    navigator.clipboard.writeText(code);
    setCopiedIdx(idx);
    setTimeout(() => setCopiedIdx(null), 2000);
  };

  // Dividir contenido por bloques de código ```lang ... ```
  const parts = useMemo(() => {
    if (!content) return [];
    const regex = /```([a-zA-Z0-9_.-]*)\n([\s\S]*?)```/g;
    const result = [];
    let lastIndex = 0;
    let match;

    while ((match = regex.exec(content)) !== null) {
      if (match.index > lastIndex) {
        result.push({ type: 'text', value: content.slice(lastIndex, match.index) });
      }
      result.push({
        type: 'code',
        lang: match[1] || 'code',
        value: match[2].trim()
      });
      lastIndex = regex.lastIndex;
    }

    if (lastIndex < content.length) {
      result.push({ type: 'text', value: content.slice(lastIndex) });
    }
    return result;
  }, [content]);

  return (
    <div className="space-y-3 text-sm leading-relaxed text-slate-200">
      {parts.map((part, idx) => {
        if (part.type === 'code') {
          return (
            <div key={idx} className="rounded-xl overflow-hidden border border-white/10 bg-[#07070B] shadow-lg my-2">
              <div className="flex items-center justify-between px-3.5 py-2 bg-white/[0.03] border-b border-white/10">
                <span className="text-xs font-mono text-blue-400 font-semibold uppercase tracking-wider">
                  {part.lang}
                </span>
                <button
                  onClick={() => handleCopy(part.value, idx)}
                  className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-white transition-colors px-2 py-1 rounded-md hover:bg-white/5"
                >
                  {copiedIdx === idx ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span className="text-emerald-400">Copiado</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copiar</span>
                    </>
                  )}
                </button>
              </div>
              <pre className="p-3.5 overflow-x-auto text-xs font-mono text-slate-300 leading-relaxed max-h-72">
                <code>{part.value}</code>
              </pre>
            </div>
          );
        }

        // Renderizado limpio de párrafos y listas
        return (
          <div key={idx} className="space-y-2 whitespace-pre-wrap">
            {part.value.split('\n').map((line, lIdx) => {
              const trimmed = line.trim();
              if (!trimmed) return <div key={lIdx} className="h-1" />;
              if (trimmed.startsWith('### ')) {
                return (
                  <h4 key={lIdx} className="text-base font-bold text-white pt-1">
                    {trimmed.replace('### ', '')}
                  </h4>
                );
              }
              if (trimmed.startsWith('## ')) {
                return (
                  <h3 key={lIdx} className="text-lg font-bold text-blue-300 pt-1">
                    {trimmed.replace('## ', '')}
                  </h3>
                );
              }
              if (trimmed.startsWith('- ') || trimmed.startsWith('* ')) {
                return (
                  <div key={lIdx} className="flex items-start gap-2 pl-1">
                    <span className="text-violet-400 mt-1">•</span>
                    <span className="flex-1">{renderInlineFormatting(trimmed.slice(2))}</span>
                  </div>
                );
              }
              return <p key={lIdx}>{renderInlineFormatting(line)}</p>;
            })}
          </div>
        );
      })}
    </div>
  );
}

function renderInlineFormatting(text) {
  const segments = text.split(/(`[^`]+`|\*\*[^*]+\*\*)/g);
  return segments.map((seg, i) => {
    if (seg.startsWith('`') && seg.endsWith('`')) {
      return (
        <code key={i} className="px-1.5 py-0.5 mx-0.5 rounded bg-white/10 text-blue-300 font-mono text-xs">
          {seg.slice(1, -1)}
        </code>
      );
    }
    if (seg.startsWith('**') && seg.endsWith('**')) {
      return (
        <strong key={i} className="font-semibold text-white">
          {seg.slice(2, -2)}
        </strong>
      );
    }
    return seg;
  });
}

// ============================================================================
// 6. COMPONENTE PRINCIPAL: DEVIA AI PLATFORM
// ============================================================================
export default function App() {
  // --- Estados de Autenticación y Usuario ---
  const [user, setUser] = useState(null);
  const [authReady, setAuthReady] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState('login'); // 'login' | 'register' | 'reset'
  const [authEmail, setAuthEmail] = useState('');
  const [authPassword, setAuthPassword] = useState('');
  const [authName, setAuthName] = useState('');
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState('');

  // --- Estados de Navegación y Vista ---
  const [view, setView] = useState('landing'); // 'landing' | 'workspace'
  const [heroPrompt, setHeroPrompt] = useState('');
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [profileModalOpen, setProfileModalOpen] = useState(false);
  const [settingsModalOpen, setSettingsModalOpen] = useState(false);
  const [historyModalOpen, setHistoryModalOpen] = useState(false);

  // --- Estados de Proyectos (Firestore + Memoria) ---
  const [projects, setProjects] = useState([]);
  const [activeProjectId, setActiveProjectId] = useState(null);
  const [projectSearch, setProjectSearch] = useState('');
  const [autoSave, setAutoSave] = useState(true);
  const [savingStatus, setSavingStatus] = useState('saved'); // 'saved' | 'saving' | 'error'
  const [renamingProjectId, setRenamingProjectId] = useState(null);
  const [renameValue, setRenameValue] = useState('');

  // --- Estados del Entorno de Trabajo (Chat + Archivos + Sandbox) ---
  const [chatInput, setChatInput] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [streamingText, setStreamingText] = useState('');
  const [attachedFiles, setAttachedFiles] = useState([]);
  const [rightTab, setRightTab] = useState('preview'); // 'preview' | 'code' | 'structure'
  const [selectedFile, setSelectedFile] = useState('index.html');
  const [newFileModalOpen, setNewFileModalOpen] = useState(false);
  const [newFileName, setNewFileName] = useState('');
  const [previewKey, setPreviewKey] = useState(0);
  const [sandboxLogs, setSandboxLogs] = useState([]);
  const [consoleOpen, setConsoleOpen] = useState(false);
  const [isFullscreenPreview, setIsFullscreenPreview] = useState(false);

  // --- Notificaciones Toast ---
  const [toasts, setToasts] = useState([]);

  const chatEndRef = useRef(null);
  const fileInputRef = useRef(null);

  const addToast = (message, type = 'info') => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  };

  // ==========================================================================
  // EFECTO 1: INICIALIZACIÓN DE AUTH (REGLA 3 DE FIREBASE)
  // ==========================================================================
  useEffect(() => {
    const initAuth = async () => {
      try {
        if (typeof __initial_auth_token !== 'undefined' && __initial_auth_token) {
          await signInWithCustomToken(auth, __initial_auth_token);
        } else {
          await signInAnonymously(auth);
        }
      } catch (err) {
        console.error('Error inicializando sesión:', err);
      } finally {
        setAuthReady(true);
      }
    };
    initAuth();

    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  // ==========================================================================
  // EFECTO 2: SINCRONIZACIÓN DE PROYECTOS DESDE FIRESTORE
  // ==========================================================================
  useEffect(() => {
    if (!user) return;

    const projectsRef = collection(db, 'artifacts', appId, 'users', user.uid, 'projects');
    const unsubscribe = onSnapshot(
      projectsRef,
      (snapshot) => {
        const list = snapshot.docs.map((docSnap) => ({
          id: docSnap.id,
          ...docSnap.data()
        }));
        // Ordenar en memoria (Regla 2: sin orderBy en Firestore)
        list.sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));
        setProjects(list);

        if (list.length > 0 && !activeProjectId) {
          setActiveProjectId(list[0].id);
        }
      },
      (error) => {
        console.error('Error cargando proyectos:', error);
      }
    );

    return () => unsubscribe();
  }, [user]);

  const activeProject = useMemo(
    () => projects.find((p) => p.id === activeProjectId) || null,
    [projects, activeProjectId]
  );

  // Asegurar archivo seleccionado válido cuando cambia el proyecto
  useEffect(() => {
    if (activeProject && activeProject.files) {
      const fileKeys = Object.keys(activeProject.files);
      if (fileKeys.length > 0 && !fileKeys.includes(selectedFile)) {
        setSelectedFile(fileKeys.includes('index.html') ? 'index.html' : fileKeys[0]);
      }
    }
  }, [activeProject, selectedFile]);

  // Auto-scroll en el chat
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [activeProject?.messages, streamingText, isGenerating]);

  // Escuchar logs y errores del iframe Sandbox
  useEffect(() => {
    const handleSandboxMessage = (event) => {
      if (event.data && event.data.source === 'devia-sandbox') {
        setSandboxLogs((prev) => [
          ...prev.slice(-49),
          {
            id: Date.now() + Math.random(),
            level: event.data.level || 'log',
            message: event.data.message,
            time: new Date().toLocaleTimeString()
          }
        ]);
      }
    };
    window.addEventListener('message', handleSandboxMessage);
    return () => window.removeEventListener('message', handleSandboxMessage);
  }, []);

  // ==========================================================================
  // FUNCIONES DE GESTIÓN DE PROYECTOS (CRUD + SNAPSHOTS)
  // ==========================================================================
  const persistProjectUpdate = async (projectId, updates) => {
    if (!user || !projectId) return;
    setSavingStatus('saving');
    try {
      const ref = doc(db, 'artifacts', appId, 'users', user.uid, 'projects', projectId);
      await updateDoc(ref, {
        ...updates,
        updatedAt: Date.now()
      });
      setSavingStatus('saved');
    } catch (err) {
      console.error('Error guardando proyecto:', err);
      setSavingStatus('error');
    }
  };

  const createNewProject = async (name = 'Nuevo Proyecto Web', initialPrompt = null) => {
    if (!user) {
      addToast('Iniciando sesión de entorno...', 'info');
      return null;
    }

    const newId = `proj_${Date.now()}`;
    const cleanName = name.length > 42 ? name.slice(0, 42) + '...' : name;

    const newProjData = {
      name: cleanName,
      createdAt: Date.now(),
      updatedAt: Date.now(),
      files: { ...DEFAULT_PROJECT_FILES },
      messages: [
        {
          id: 'welcome',
          role: 'assistant',
          content:
            '¡Hola! Soy **DEVIA AI**, tu arquitecto y desarrollador de software full-stack.\n\nEstoy listo para construir aplicaciones web, videojuegos, paneles administrativos, scripts, bases de datos o interfaces UI/UX desde cero. ¿Qué deseas desarrollar o mejorar hoy?',
          timestamp: Date.now()
        }
      ],
      versions: [
        {
          id: `v_${Date.now()}`,
          label: 'Versión Inicial',
          timestamp: Date.now(),
          files: { ...DEFAULT_PROJECT_FILES }
        }
      ]
    };

    try {
      const ref = doc(db, 'artifacts', appId, 'users', user.uid, 'projects', newId);
      await setDoc(ref, newProjData);
      setActiveProjectId(newId);
      setSelectedFile('index.html');
      setSandboxLogs([]);
      setView('workspace');
      addToast(`Proyecto "${cleanName}" creado`, 'success');

      if (initialPrompt && initialPrompt.trim()) {
        setTimeout(() => {
          sendPromptToAI(initialPrompt.trim(), newProjData, newId);
        }, 250);
      }
      return newId;
    } catch (err) {
      console.error('Error creando proyecto:', err);
      addToast('No se pudo crear el proyecto. Intenta de nuevo.', 'error');
      return null;
    }
  };

  const deleteProject = async (projectId, e) => {
    e?.stopPropagation();
    if (!user || !projectId) return;
    try {
      await deleteDoc(doc(db, 'artifacts', appId, 'users', user.uid, 'projects', projectId));
      if (activeProjectId === projectId) {
        const remaining = projects.filter((p) => p.id !== projectId);
        setActiveProjectId(remaining.length > 0 ? remaining[0].id : null);
      }
      addToast('Proyecto eliminado correctamente', 'info');
    } catch (err) {
      addToast('Error al eliminar el proyecto', 'error');
    }
  };

  const startRenameProject = (proj, e) => {
    e?.stopPropagation();
    setRenamingProjectId(proj.id);
    setRenameValue(proj.name);
  };

  const commitRenameProject = async (projectId) => {
    if (!renameValue.trim()) {
      setRenamingProjectId(null);
      return;
    }
    await persistProjectUpdate(projectId, { name: renameValue.trim() });
    setRenamingProjectId(null);
    addToast('Nombre del proyecto actualizado', 'success');
  };

  const saveVersionSnapshot = async (customLabel) => {
    if (!activeProject) return;
    const versions = activeProject.versions || [];
    const newSnapshot = {
      id: `v_${Date.now()}`,
      label: customLabel || `Versión #${versions.length + 1}`,
      timestamp: Date.now(),
      files: { ...activeProject.files }
    };
    await persistProjectUpdate(activeProject.id, {
      versions: [newSnapshot, ...versions].slice(0, 15)
    });
    addToast(`Instantánea "${newSnapshot.label}" guardada en el historial`, 'success');
  };

  const restoreVersionSnapshot = async (version) => {
    if (!activeProject || !version?.files) return;
    await persistProjectUpdate(activeProject.id, {
      files: { ...version.files }
    });
    setPreviewKey((k) => k + 1);
    setHistoryModalOpen(false);
    addToast(`Restaurado a "${version.label}"`, 'success');
  };

  // ==========================================================================
  // INTEGRACIÓN REAL CON GEMINI API (GENERACIÓN Y EDICIÓN DE CÓDIGO)
  // ==========================================================================
  const parseAIFilesFromResponse = (rawText) => {
    // Buscar bloques con formato ```html:index.html o ```css:styles.css o bloques estándar
    const fileRegex = /```([a-zA-Z0-9_.-]+)(?::([^\n`]+))?\n([\s\S]*?)```/g;
    const extractedFiles = {};
    let match;

    while ((match = fileRegex.exec(rawText)) !== null) {
      const lang = match[1].trim().toLowerCase();
      const explicitName = match[2]?.trim();
      const code = match[3].trim();

      if (explicitName) {
        extractedFiles[explicitName] = code;
      } else if (lang === 'html') {
        extractedFiles['index.html'] = code;
      } else if (lang === 'css') {
        extractedFiles['styles.css'] = code;
      } else if (lang === 'javascript' || lang === 'js') {
        extractedFiles['app.js'] = code;
      } else if (lang === 'python' || lang === 'py') {
        extractedFiles['main.py'] = code;
      } else if (lang === 'sql') {
        extractedFiles['schema.sql'] = code;
      } else if (lang === 'json') {
        extractedFiles['data.json'] = code;
      }
    }
    return extractedFiles;
  };

  const sendPromptToAI = async (promptText, overrideProject = null, overrideProjectId = null) => {
    const targetProject = overrideProject || activeProject;
    const targetId = overrideProjectId || activeProjectId;

    if (!promptText.trim() || isGenerating) return;

    // Si no hay proyecto activo, creamos uno automáticamente con esa instrucción
    if (!targetProject || !targetId) {
      await createNewProject(promptText.trim(), promptText.trim());
      return;
    }

    setIsGenerating(true);
    setStreamingText('');
    setSandboxLogs([]);

    // Construir mensaje del usuario incluyendo archivos adjuntos si los hay
    let fullUserPrompt = promptText.trim();
    if (attachedFiles.length > 0) {
      const attachmentsContext = attachedFiles
        .map((f) => `\n--- ARCHIVO ADJUNTO: ${f.name} ---\n${f.content}\n--- FIN ARCHIVO ---`)
        .join('\n');
      fullUserPrompt += `\n\nArchivos adjuntos por el usuario:${attachmentsContext}`;
    }

    const userMsg = {
      id: `msg_${Date.now()}`,
      role: 'user',
      content: promptText.trim(),
      attachments: attachedFiles.map((f) => f.name),
      timestamp: Date.now()
    };

    const updatedMessages = [...(targetProject.messages || []), userMsg];
    setAttachedFiles([]);
    setChatInput('');

    // Guardar mensaje del usuario inmediatamente
    await persistProjectUpdate(targetId, { messages: updatedMessages });

    // Preparar contexto actual de los archivos del proyecto
    const currentFilesContext = Object.entries(targetProject.files || {})
      .map(([fname, fcontent]) => `=== ARCHIVO ACTUAL: ${fname} ===\n${fcontent}`)
      .join('\n\n');

    const systemInstruction = `Eres DEVIA AI, una inteligencia artificial de élite especializada en arquitectura y desarrollo de software full-stack, diseño UI/UX futurista y programación profesional.

REGLAS CRÍTICAS DE RESPUESTA:
1. Responde SIEMPRE en español claro, profesional y directo.
2. Cuando el usuario pida crear, modificar, corregir o mejorar una aplicación, web, juego, dashboard o sistema, DEBES generar el código completo y funcional dividido en archivos usando OBLIGATORIAMENTE esta sintaxis de bloques de código con nombre de archivo:
\`\`\`html:index.html
<!-- código HTML completo -->
\`\`\`
\`\`\`css:styles.css
/* código CSS completo y moderno */
\`\`\`
\`\`\`javascript:app.js
// código JavaScript completo, interactivo y sin errores
\`\`\`
3. También puedes incluir archivos adicionales si el proyecto lo requiere (por ejemplo \`\`\`sql:schema.sql, \`\`\`python:backend.py, \`\`\`json:package.json, \`\`\`markdown:README.md).
4. En \`index.html\`, asegúrate de enlazar \`<link rel="stylesheet" href="styles.css">\` y \`<script src="app.js"></script>\` correctamente para que la vista previa en vivo funcione al instante.
5. Nunca uses \`alert()\` ni \`confirm()\` en el código generado; usa modales o notificaciones integradas en el DOM.
6. Haz que los diseños sean visualmente impactantes, responsivos, con excelente contraste, animaciones suaves e interactividad real completa (sin funciones vacías ni placeholders).
7. Antes o después de los bloques de código, explica brevemente la arquitectura implementada o las mejoras realizadas.`;

    // Historial reciente de conversación para contexto
    const conversationHistory = updatedMessages.slice(-8).map((m) => ({
      role: m.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: m.content }]
    }));

    // Inyectar contexto de archivos en el último turno del usuario
    conversationHistory[conversationHistory.length - 1] = {
      role: 'user',
      parts: [
        {
          text: `CONTEXTO DE ARCHIVOS ACTUALES DEL PROYECTO:\n${currentFilesContext}\n\nINSTRUCCIÓN DEL DESARROLLADOR:\n${fullUserPrompt}`
        }
      ]
    };

    try {
      const apiKey = '';
      const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=${apiKey}`;

      let responseData = null;
      const delays = [1000, 2000, 4000];

      for (let attempt = 0; attempt <= delays.length; attempt++) {
        try {
          const res = await fetch(apiUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              contents: conversationHistory,
              systemInstruction: {
                parts: [{ text: systemInstruction }]
              }
            })
          });

          if (!res.ok) {
            throw new Error(`HTTP ${res.status}`);
          }
          responseData = await res.json();
          break;
        } catch (fetchErr) {
          if (attempt === delays.length) throw fetchErr;
          await new Promise((r) => setTimeout(r, delays[attempt]));
        }
      }

      const aiText =
        responseData?.candidates?.[0]?.content?.parts?.[0]?.text ||
        'No se recibió respuesta del modelo. Por favor, intenta reformular tu instrucción.';

      // Efecto de streaming progresivo fluido en pantalla
      let currentIdx = 0;
      const step = Math.max(18, Math.floor(aiText.length / 45));
      await new Promise((resolve) => {
        const timer = setInterval(() => {
          currentIdx += step;
          if (currentIdx >= aiText.length) {
            setStreamingText(aiText);
            clearInterval(timer);
            resolve();
          } else {
            setStreamingText(aiText.slice(0, currentIdx));
          }
        }, 20);
      });

      // Extraer archivos generados y actualizar el proyecto
      const parsedFiles = parseAIFilesFromResponse(aiText);
      const hasGeneratedCode = Object.keys(parsedFiles).length > 0;
      const mergedFiles = hasGeneratedCode
        ? { ...(targetProject.files || {}), ...parsedFiles }
        : targetProject.files || {};

      const assistantMsg = {
        id: `msg_${Date.now() + 1}`,
        role: 'assistant',
        content: aiText,
        updatedFiles: Object.keys(parsedFiles),
        timestamp: Date.now()
      };

      const finalMessages = [...updatedMessages, assistantMsg];

      // Guardar instantánea automática si se generó código nuevo
      const updatedVersions = [...(targetProject.versions || [])];
      if (hasGeneratedCode) {
        updatedVersions.unshift({
          id: `v_${Date.now()}`,
          label: `IA: ${promptText.slice(0, 28)}${promptText.length > 28 ? '...' : ''}`,
          timestamp: Date.now(),
          files: { ...mergedFiles }
        });
      }

      await persistProjectUpdate(targetId, {
        files: mergedFiles,
        messages: finalMessages,
        versions: updatedVersions.slice(0, 15)
      });

      if (hasGeneratedCode) {
        setPreviewKey((k) => k + 1);
        setRightTab('preview');
        addToast(
          `Código generado (${Object.keys(parsedFiles).join(', ')})`,
          'success'
        );
      }
    } catch (err) {
      console.error('Error llamando a Gemini API:', err);
      const errorMsg = {
        id: `msg_err_${Date.now()}`,
        role: 'assistant',
        content:
          '⚠️ **Error de conexión con el motor de IA.** No se pudo completar la solicitud en este momento. Verifica tu conexión e inténtalo nuevamente.',
        timestamp: Date.now()
      };
      await persistProjectUpdate(targetId, {
        messages: [...updatedMessages, errorMsg]
      });
      addToast('Error al comunicarse con DEVIA AI', 'error');
    } finally {
      setIsGenerating(false);
      setStreamingText('');
    }
  };

  // ==========================================================================
  // CONSTRUCCIÓN DEL DOCUMENTO SANDBOX PARA VISTA PREVIA EN VIVO
  // ==========================================================================
  const sandboxSrcDoc = useMemo(() => {
    const files = activeProject?.files || DEFAULT_PROJECT_FILES;
    let html = files['index.html'] || '<h1>Sin index.html</h1>';
    const css = files['styles.css'] || '';
    const js = files['app.js'] || '';

    // Script inyectado para capturar console.log, console.error y errores en tiempo de ejecución
    const bridgeScript = `
      <script>
        (function() {
          const send = (level, args) => {
            try {
              const msg = Array.from(args).map(a => typeof a === 'object' ? JSON.stringify(a) : String(a)).join(' ');
              window.parent.postMessage({ source: 'devia-sandbox', level, message: msg }, '*');
            } catch (e) {}
          };
          const origLog = console.log;
          const origWarn = console.warn;
          const origError = console.error;
          console.log = function(...args) { send('log', args); origLog.apply(console, args); };
          console.warn = function(...args) { send('warn', args); origWarn.apply(console, args); };
          console.error = function(...args) { send('error', args); origError.apply(console, args); };
          window.onerror = function(message, source, lineno, colno) {
            send('error', [message + ' (Línea ' + lineno + ')']);
            return false;
          };
        })();
      </script>
    `;

    // Reemplazar referencias externas locales por contenido inline para ejecución aislada perfecta
    html = html.replace(/<link[^>]*href=["']styles\.css["'][^>]*>/gi, '');
    html = html.replace(/<script[^>]*src=["']app\.js["'][^>]*><\/script>/gi, '');

    const styleTag = css ? `<style>\n${css}\n</style>` : '';
    const scriptTag = js ? `<script>\n${js}\n</script>` : '';

    if (html.includes('</head>')) {
      html = html.replace('</head>', `${bridgeScript}\n${styleTag}\n</head>`);
    } else {
      html = `${bridgeScript}\n${styleTag}\n${html}`;
    }

    if (html.includes('</body>')) {
      html = html.replace('</body>', `${scriptTag}\n</body>`);
    } else {
      html = `${html}\n${scriptTag}`;
    }

    return html;
  }, [activeProject?.files, previewKey]);

  // ==========================================================================
  // ACCIONES DE ARCHIVOS Y DESCARGA ZIP
  // ==========================================================================
  const handleFileContentChange = async (newCode) => {
    if (!activeProject || !selectedFile) return;
    const updatedFiles = {
      ...activeProject.files,
      [selectedFile]: newCode
    };
    // Actualizar estado local rápido y persistir si autoSave está activo
    setProjects((prev) =>
      prev.map((p) => (p.id === activeProject.id ? { ...p, files: updatedFiles } : p))
    );
    if (autoSave) {
      await persistProjectUpdate(activeProject.id, { files: updatedFiles });
    }
  };

  const handleCreateFile = async (e) => {
    e.preventDefault();
    const clean = newFileName.trim();
    if (!clean || !activeProject) return;
    if (activeProject.files[clean]) {
      addToast('Ya existe un archivo con ese nombre', 'error');
      return;
    }
    const updatedFiles = {
      ...activeProject.files,
      [clean]: `// Archivo ${clean} creado en DEVIA AI\n`
    };
    await persistProjectUpdate(activeProject.id, { files: updatedFiles });
    setSelectedFile(clean);
    setNewFileName('');
    setNewFileModalOpen(false);
    setRightTab('code');
    addToast(`Archivo "${clean}" creado`, 'success');
  };

  const handleDeleteFile = async (fileName, e) => {
    e.stopPropagation();
    if (!activeProject) return;
    const keys = Object.keys(activeProject.files);
    if (keys.length <= 1) {
      addToast('El proyecto debe tener al menos un archivo', 'error');
      return;
    }
    const updatedFiles = { ...activeProject.files };
    delete updatedFiles[fileName];
    await persistProjectUpdate(activeProject.id, { files: updatedFiles });
    if (selectedFile === fileName) {
      setSelectedFile(Object.keys(updatedFiles)[0]);
    }
    addToast(`Archivo "${fileName}" eliminado`, 'info');
  };

  const handleDownloadZip = () => {
    if (!activeProject) return;
    try {
      const zipBlob = createZipBlob(activeProject.files || DEFAULT_PROJECT_FILES);
      const url = URL.createObjectURL(zipBlob);
      const a = document.createElement('a');
      const slug = activeProject.name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
      a.href = url;
      a.download = `${slug || 'devia-ai-project'}.zip`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      addToast('Proyecto descargado en formato ZIP', 'success');
    } catch (err) {
      console.error('Error generando ZIP:', err);
      addToast('Error al generar el archivo ZIP', 'error');
    }
  };

  const handleAttachFiles = (e) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;

    files.forEach((file) => {
      if (file.size > 200 * 1024) {
        addToast(`El archivo ${file.name} supera el límite de 200KB`, 'error');
        return;
      }
      const reader = new FileReader();
      reader.onload = (ev) => {
        setAttachedFiles((prev) => [
          ...prev,
          { name: file.name, content: String(ev.target?.result || '') }
        ]);
        addToast(`Archivo "${file.name}" adjuntado al contexto`, 'success');
      };
      reader.readAsText(file);
    });
    e.target.value = '';
  };

  // ==========================================================================
  // MANEJADORES DE AUTENTICACIÓN (REGISTRO, LOGIN, RECUPERACIÓN)
  // ==========================================================================
  const handleAuthSubmit = async (e) => {
    e.preventDefault();
    setAuthError('');
    setAuthLoading(true);
    try {
      if (authMode === 'register') {
        const cred = await createUserWithEmailAndPassword(auth, authEmail, authPassword);
        if (authName.trim()) {
          await updateProfile(cred.user, { displayName: authName.trim() });
        }
        addToast('¡Cuenta creada con éxito! Bienvenido a DEVIA AI', 'success');
        setAuthModalOpen(false);
      } else if (authMode === 'login') {
        await signInWithEmailAndPassword(auth, authEmail, authPassword);
        addToast('Sesión iniciada correctamente', 'success');
        setAuthModalOpen(false);
      } else if (authMode === 'reset') {
        await sendPasswordResetEmail(auth, authEmail);
        addToast('Enlace de recuperación enviado a tu correo', 'success');
        setAuthMode('login');
      }
    } catch (err) {
      const code = err?.code || '';
      if (code.includes('email-already-in-use')) {
        setAuthError('Este correo electrónico ya está registrado.');
      } else if (code.includes('invalid-credential') || code.includes('wrong-password') || code.includes('user-not-found')) {
        setAuthError('Correo o contraseña incorrectos.');
      } else if (code.includes('weak-password')) {
        setAuthError('La contraseña debe tener al menos 6 caracteres.');
      } else {
        setAuthError('No se pudo completar la operación. Verifica tus datos.');
      }
    } finally {
      setAuthLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
      await signInAnonymously(auth);
      setProfileModalOpen(false);
      addToast('Sesión cerrada', 'info');
    } catch (err) {
      console.error(err);
    }
  };

  const filteredProjects = useMemo(() => {
    if (!projectSearch.trim()) return projects;
    return projects.filter((p) =>
      p.name.toLowerCase().includes(projectSearch.toLowerCase())
    );
  }, [projects, projectSearch]);

  const errorCount = sandboxLogs.filter((l) => l.level === 'error').length;

  // ==========================================================================
  // VISTA 1: LANDING PAGE FUTURISTA DE DEVIA AI
  // ==========================================================================
  if (view === 'landing') {
    return (
      <div className="min-h-screen bg-[#050508] text-white selection:bg-violet-600/40 selection:text-white overflow-x-hidden relative">
        {/* Efectos ambientales de luz */}
        <div className="pointer-events-none fixed inset-0 overflow-hidden">
          <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-gradient-to-r from-blue-600/20 via-violet-600/20 to-indigo-600/10 blur-[130px] rounded-full" />
          <div className="absolute bottom-0 right-0 w-[500px] h-[400px] bg-blue-600/10 blur-[120px] rounded-full" />
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage:
                'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)',
              backgroundSize: '48px 48px'
            }}
          />
        </div>

        {/* Barra de Navegación */}
        <header className="sticky top-0 z-40 border-b border-white/[0.07] bg-[#050508]/80 backdrop-blur-xl">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 py-3.5 flex items-center justify-between">
            <DeviaLogo onClick={() => setView('landing')} />

            <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300">
              <a href="#caracteristicas" className="hover:text-white transition-colors">
                Características
              </a>
              <a href="#ejemplos" className="hover:text-white transition-colors">
                Ejemplos
              </a>
              <button
                onClick={() => {
                  if (projects.length > 0) {
                    setView('workspace');
                  } else {
                    createNewProject('Mi Primer Proyecto');
                  }
                }}
                className="hover:text-blue-400 transition-colors flex items-center gap-1.5"
              >
                <Terminal className="w-4 h-4 text-violet-400" />
                Espacio de Trabajo
              </button>
            </nav>

            <div className="flex items-center gap-2.5 sm:gap-3">
              {user && !user.isAnonymous ? (
                <>
                  <button
                    onClick={() => setView('workspace')}
                    className="hidden sm:flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold text-white transition-all"
                  >
                    <Folder className="w-3.5 h-3.5 text-blue-400" />
                    Mis Proyectos ({projects.length})
                  </button>
                  <button
                    onClick={() => setProfileModalOpen(true)}
                    className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-gradient-to-r from-blue-600/20 to-violet-600/20 border border-violet-500/30 text-xs font-semibold text-white hover:border-violet-400 transition-all"
                  >
                    <User className="w-3.5 h-3.5 text-violet-300" />
                    <span>{user.displayName || user.email?.split('@')[0]}</span>
                  </button>
                </>
              ) : (
                <>
                  <button
                    onClick={() => {
                      setAuthMode('login');
                      setAuthError('');
                      setAuthModalOpen(true);
                    }}
                    className="px-4 py-2 rounded-xl text-sm font-medium text-slate-300 hover:text-white hover:bg-white/5 transition-all"
                  >
                    Iniciar Sesión
                  </button>
                  <button
                    onClick={() => {
                      setAuthMode('register');
                      setAuthError('');
                      setAuthModalOpen(true);
                    }}
                    className="px-4 py-2 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 shadow-lg shadow-violet-600/25 transition-all"
                  >
                    Registrarse
                  </button>
                </>
              )}
            </div>
          </div>
        </header>

        {/* Sección Principal (Hero) */}
        <main className="relative z-10">
          <section className="max-w-5xl mx-auto px-4 sm:px-6 pt-16 pb-20 sm:pt-24 sm:pb-24 text-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/[0.04] border border-white/10 backdrop-blur-md text-xs font-semibold tracking-wider text-blue-300 mb-8 shadow-inner">
              <Sparkles className="w-3.5 h-3.5 text-violet-400" />
              <span>PLATAFORMA DE INGENIERÍA DE SOFTWARE IMPULSADA POR IA</span>
            </div>

            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight leading-[1.08] mb-6">
              <span className="bg-gradient-to-b from-white via-white to-slate-400 bg-clip-text text-transparent">
                CONVIERTE TUS IDEAS
              </span>
              <br />
              <span className="bg-gradient-to-r from-blue-400 via-indigo-400 to-violet-400 bg-clip-text text-transparent">
                EN REALIDAD.
              </span>
            </h1>

            <p className="max-w-2xl mx-auto text-base sm:text-xl text-slate-400 leading-relaxed mb-10">
              Tu próximo proyecto comienza con una simple instrucción. Deja que{' '}
              <span className="text-white font-semibold">DEVIA AI</span> lo desarrolle contigo.
            </p>

            {/* Caja de Prompt Principal */}
            <div className="max-w-3xl mx-auto relative group">
              <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-600 via-violet-600 to-indigo-600 rounded-3xl blur opacity-30 group-hover:opacity-55 transition duration-500" />
              <div className="relative bg-[#0D0D14]/95 border border-white/15 rounded-3xl p-4 sm:p-5 backdrop-blur-2xl shadow-2xl text-left">
                <div className="flex items-center justify-between pb-3 mb-3 border-b border-white/[0.07]">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                    <span className="ml-2 text-xs font-mono text-slate-400">
                      devia-architect — prompt-engine
                    </span>
                  </div>
                  <span className="text-[11px] text-violet-400 font-medium flex items-center gap-1">
                    <Cpu className="w-3.5 h-3.5" /> Gemini Code Engine Activo
                  </span>
                </div>

                <textarea
                  rows={4}
                  value={heroPrompt}
                  onChange={(e) => setHeroPrompt(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
                      createNewProject(
                        heroPrompt.trim() || 'Proyecto Generado por IA',
                        heroPrompt.trim() ||
                          'Quiero crear una tienda online moderna con sistema de pagos.'
                      );
                    }
                  }}
                  placeholder="Quiero crear una tienda online moderna con sistema de pagos."
                  className="w-full bg-transparent text-white placeholder-slate-500 text-base sm:text-lg resize-none focus:outline-none leading-relaxed"
                />

                {/* Etiquetas rápidas */}
                <div className="flex flex-wrap items-center justify-between gap-3 pt-4 mt-2 border-t border-white/[0.07]">
                  <div className="flex flex-wrap items-center gap-1.5">
                    {[
                      { label: 'Web App', text: 'Crea una aplicación web moderna tipo SaaS con dashboard interactivo.' },
                      { label: 'Videojuego 2D', text: 'Desarrolla un videojuego arcade 2D jugable en HTML5 Canvas con puntuación.' },
                      { label: 'Sistema Admin', text: 'Construye un panel de administración con tabla de usuarios, métricas y filtros.' },
                      { label: 'API & DB', text: 'Diseña un gestor de base de datos con esquema SQL y visor de registros.' },
                      { label: 'UI/UX', text: 'Crea una interfaz futurista estilo fintech con tarjetas y animaciones.' }
                    ].map((tag) => (
                      <button
                        key={tag.label}
                        type="button"
                        onClick={() => setHeroPrompt(tag.text)}
                        className="px-2.5 py-1 rounded-lg bg-white/[0.04] hover:bg-white/10 border border-white/10 text-xs text-slate-300 hover:text-white transition-all"
                      >
                        + {tag.label}
                      </button>
                    ))}
                  </div>

                  <button
                    onClick={() => {
                      const promptToRun =
                        heroPrompt.trim() ||
                        'Quiero crear una tienda online moderna con sistema de pagos.';
                      createNewProject(promptToRun, promptToRun);
                    }}
                    className="w-full sm:w-auto flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-2xl font-bold text-sm tracking-wide text-white bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 shadow-xl shadow-blue-600/30 hover:shadow-violet-600/40 transform hover:-translate-y-0.5 transition-all cursor-pointer"
                  >
                    <Wand2 className="w-4 h-4" />
                    <span>GENERAR PROYECTO</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* Sección de Ejemplos Interactivos */}
          <section id="ejemplos" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-blue-400">
                  Plantillas & Generación Instantánea
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
                  Ejemplos de proyectos que puedes crear hoy
                </h2>
              </div>
              <button
                onClick={() => createNewProject('Proyecto en Blanco')}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-sm font-medium text-slate-200 transition-all self-start"
              >
                <Plus className="w-4 h-4 text-blue-400" />
                Abrir IDE en Blanco
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {STARTER_EXAMPLES.map((example) => {
                const IconComponent = example.icon;
                return (
                  <div
                    key={example.id}
                    onClick={() => createNewProject(example.title, example.prompt)}
                    className="group relative rounded-2xl bg-[#0D0D14] border border-white/[0.08] hover:border-violet-500/50 p-6 transition-all duration-300 cursor-pointer hover:-translate-y-1 hover:shadow-2xl hover:shadow-violet-950/30 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <div
                          className={`w-11 h-11 rounded-xl bg-gradient-to-br ${example.color} p-[1px]`}
                        >
                          <div className="w-full h-full bg-[#0D0D14] rounded-[11px] flex items-center justify-center">
                            <IconComponent className="w-5 h-5 text-white" />
                          </div>
                        </div>
                        <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-white/5 text-slate-300 border border-white/10">
                          {example.category}
                        </span>
                      </div>

                      <h3 className="text-lg font-bold text-white group-hover:text-blue-300 transition-colors mb-2">
                        {example.title}
                      </h3>
                      <p className="text-sm text-slate-400 leading-relaxed mb-5">
                        {example.description}
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t border-white/[0.06] text-xs font-semibold text-violet-400 group-hover:text-blue-400 transition-colors">
                      <span>Construir con DEVIA AI</span>
                      <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Sección de Características */}
          <section id="caracteristicas" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-white/[0.06]">
            <div className="text-center max-w-2xl mx-auto mb-14">
              <h2 className="text-2xl sm:text-4xl font-extrabold text-white mb-4">
                Un entorno de ingeniería completo en tu navegador
              </h2>
              <p className="text-slate-400 text-sm sm:text-base">
                Combina el razonamiento conversacional con edición multi-archivo, vista previa aislada y exportación lista para producción.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {[
                {
                  icon: Cpu,
                  title: 'IA Arquitecta Real',
                  desc: 'Genera, analiza, depura y refactoriza proyectos multi-archivo manteniendo el contexto completo.'
                },
                {
                  icon: Eye,
                  title: 'Sandbox en Tiempo Real',
                  desc: 'Ejecuta HTML, CSS y JavaScript al instante en un iframe aislado con detección automática de errores.'
                },
                {
                  icon: History,
                  title: 'Historial de Versiones',
                  desc: 'Cada generación guarda una instantánea restaurable y sincronizada automáticamente en la nube.'
                },
                {
                  icon: Download,
                  title: 'Exportación ZIP Limpia',
                  desc: 'Descarga toda la estructura de archivos de tu proyecto lista para desplegar en cualquier servidor.'
                }
              ].map((feat, i) => {
                const FIcon = feat.icon;
                return (
                  <div
                    key={i}
                    className="p-6 rounded-2xl bg-white/[0.02] border border-white/[0.07] hover:border-blue-500/30 transition-all"
                  >
                    <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center mb-4">
                      <FIcon className="w-5 h-5 text-blue-400" />
                    </div>
                    <h3 className="text-base font-bold text-white mb-2">{feat.title}</h3>
                    <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">{feat.desc}</p>
                  </div>
                );
              })}
            </div>
          </section>
        </main>

        {/* Footer */}
        <footer className="border-t border-white/[0.07] py-8 px-4 text-center text-xs text-slate-500">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
            <DeviaLogo size="sm" onClick={() => setView('landing')} />
            <p>© {new Date().getFullYear()} DEVIA AI — Inteligencia Artificial Desarrolladora. Todos los derechos reservados.</p>
          </div>
        </footer>

        {/* Modales Globales */}
        {renderModals()}
        {renderToasts()}
      </div>
    );
  }

  // ==========================================================================
  // VISTA 2: ESPACIO DE TRABAJO DE LA IA (3 PANELES: SIDEBAR + CHAT + SANDBOX)
  // ==========================================================================
  return (
    <div className="h-screen w-screen bg-[#050508] text-white flex flex-col overflow-hidden select-none sm:select-auto">
      {/* Barra Superior del IDE */}
      <header className="h-14 border-b border-white/[0.08] bg-[#09090F] px-3 sm:px-4 flex items-center justify-between shrink-0 z-30">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setMobileSidebarOpen(!mobileSidebarOpen)}
            className="lg:hidden p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/5"
            title="Menú de proyectos"
          >
            <Menu className="w-5 h-5" />
          </button>

          <DeviaLogo size="sm" onClick={() => setView('landing')} />

          <div className="hidden sm:flex items-center gap-2 pl-3 border-l border-white/10">
            <span className="text-xs font-semibold text-white truncate max-w-[200px]">
              {activeProject?.name || 'Sin proyecto seleccionado'}
            </span>
            <span className="flex items-center gap-1 text-[11px] px-2 py-0.5 rounded-full bg-white/5 text-slate-400">
              {savingStatus === 'saving' ? (
                <>
                  <RefreshCw className="w-3 h-3 animate-spin text-blue-400" />
                  Guardando...
                </>
              ) : (
                <>
                  <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                  Guardado
                </>
              )}
            </span>
          </div>
        </div>

        {/* Controles centrales y derechos */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => saveVersionSnapshot()}
            disabled={!activeProject}
            className="hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.04] hover:bg-white/10 border border-white/10 text-xs font-medium text-slate-300 hover:text-white transition-all disabled:opacity-40"
            title="Guardar instantánea de versión"
          >
            <Save className="w-3.5 h-3.5 text-blue-400" />
            <span>Guardar Versión</span>
          </button>

          <button
            onClick={() => setHistoryModalOpen(true)}
            disabled={!activeProject}
            className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.04] hover:bg-white/10 border border-white/10 text-xs font-medium text-slate-300 hover:text-white transition-all disabled:opacity-40"
            title="Historial de cambios"
          >
            <History className="w-3.5 h-3.5 text-violet-400" />
            <span>Historial ({activeProject?.versions?.length || 0})</span>
          </button>

          <button
            onClick={handleDownloadZip}
            disabled={!activeProject}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 text-xs font-semibold text-white shadow-md shadow-violet-600/20 transition-all disabled:opacity-40"
          >
            <Download className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Descargar ZIP</span>
          </button>

          <button
            onClick={() => setProfileModalOpen(true)}
            className="p-2 rounded-lg bg-white/[0.04] hover:bg-white/10 border border-white/10 text-slate-300 hover:text-white transition-all"
            title="Cuenta y Perfil"
          >
            <User className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Contenedor Principal de 3 Paneles */}
      <div className="flex-1 flex overflow-hidden relative">
        {/* ==================================================================
            PANEL IZQUIERDO: PROYECTOS, ARCHIVOS Y CONFIGURACIÓN
            ================================================================== */}
        <aside
          className={`${
            mobileSidebarOpen ? 'translate-x-0' : '-translate-x-full'
          } lg:translate-x-0 fixed lg:static inset-y-14 left-0 z-30 w-64 bg-[#0A0A10] border-r border-white/[0.08] flex flex-col transition-transform duration-200 shrink-0`}
        >
          {/* Botón Crear Nuevo Proyecto */}
          <div className="p-3 border-b border-white/[0.07]">
            <button
              onClick={() => {
                createNewProject(`Proyecto #${projects.length + 1}`);
                setMobileSidebarOpen(false);
              }}
              className="w-full flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-gradient-to-r from-blue-600/20 to-violet-600/20 hover:from-blue-600/30 hover:to-violet-600/30 border border-violet-500/30 text-xs font-bold text-white transition-all"
            >
              <Plus className="w-4 h-4 text-blue-400" />
              <span>Nuevo Proyecto</span>
            </button>

            <div className="relative mt-2.5">
              <Search className="w-3.5 h-3.5 text-slate-500 absolute left-2.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={projectSearch}
                onChange={(e) => setProjectSearch(e.target.value)}
                placeholder="Buscar proyecto..."
                className="w-full bg-white/[0.03] border border-white/[0.08] rounded-lg pl-8 pr-2.5 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500/50"
              />
            </div>
          </div>

          {/* Lista de Proyectos Recientes */}
          <div className="flex-1 overflow-y-auto p-2.5 space-y-4">
            <div>
              <div className="px-2 mb-1.5 flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                  Proyectos Recientes
                </span>
                <span className="text-[10px] text-slate-600">{filteredProjects.length}</span>
              </div>

              <div className="space-y-1 max-h-44 overflow-y-auto pr-0.5">
                {filteredProjects.map((proj) => {
                  const isActive = proj.id === activeProjectId;
                  return (
                    <div
                      key={proj.id}
                      onClick={() => {
                        setActiveProjectId(proj.id);
                        setMobileSidebarOpen(false);
                      }}
                      className={`group flex items-center justify-between px-2.5 py-2 rounded-lg text-xs cursor-pointer transition-all ${
                        isActive
                          ? 'bg-gradient-to-r from-blue-600/20 to-violet-600/15 text-white border border-blue-500/30'
                          : 'text-slate-400 hover:text-white hover:bg-white/[0.04]'
                      }`}
                    >
                      {renamingProjectId === proj.id ? (
                        <input
                          autoFocus
                          value={renameValue}
                          onChange={(e) => setRenameValue(e.target.value)}
                          onBlur={() => commitRenameProject(proj.id)}
                          onKeyDown={(e) => e.key === 'Enter' && commitRenameProject(proj.id)}
                          onClick={(e) => e.stopPropagation()}
                          className="bg-black/60 border border-blue-500 rounded px-1.5 py-0.5 text-xs text-white w-full focus:outline-none"
                        />
                      ) : (
                        <>
                          <div className="flex items-center gap-2 truncate pr-1">
                            <Folder
                              className={`w-3.5 h-3.5 shrink-0 ${
                                isActive ? 'text-blue-400' : 'text-slate-500'
                              }`}
                            />
                            <span className="truncate font-medium">{proj.name}</span>
                          </div>
                          <div className="hidden group-hover:flex items-center gap-1 shrink-0">
                            <button
                              onClick={(e) => startRenameProject(proj, e)}
                              className="p-1 hover:text-blue-400"
                              title="Renombrar"
                            >
                              <Edit3 className="w-3 h-3" />
                            </button>
                            <button
                              onClick={(e) => deleteProject(proj.id, e)}
                              className="p-1 hover:text-rose-400"
                              title="Eliminar"
                            >
                              <Trash2 className="w-3 h-3" />
                            </button>
                          </div>
                        </>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Explorador de Archivos del Proyecto Activo */}
            {activeProject && (
              <div className="pt-2 border-t border-white/[0.07]">
                <div className="px-2 mb-1.5 flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                    Archivos del Proyecto
                  </span>
                  <button
                    onClick={() => setNewFileModalOpen(true)}
                    className="p-1 rounded hover:bg-white/10 text-slate-400 hover:text-blue-400 transition-colors"
                    title="Nuevo archivo"
                  >
                    <FilePlus2 className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="space-y-0.5">
                  {Object.keys(activeProject.files || {}).map((fileName) => {
                    const isFileSelected = selectedFile === fileName;
                    return (
                      <div
                        key={fileName}
                        onClick={() => {
                          setSelectedFile(fileName);
                          setRightTab('code');
                          setMobileSidebarOpen(false);
                        }}
                        className={`group flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs cursor-pointer transition-all ${
                          isFileSelected && rightTab === 'code'
                            ? 'bg-white/10 text-blue-300 font-semibold'
                            : 'text-slate-400 hover:text-white hover:bg-white/[0.04]'
                        }`}
                      >
                        <div className="flex items-center gap-2 truncate">
                          <FileCode className="w-3.5 h-3.5 text-violet-400 shrink-0" />
                          <span className="truncate font-mono text-[11px]">{fileName}</span>
                        </div>
                        {Object.keys(activeProject.files).length > 1 && (
                          <button
                            onClick={(e) => handleDeleteFile(fileName, e)}
                            className="opacity-0 group-hover:opacity-100 p-0.5 text-slate-500 hover:text-rose-400 transition-opacity"
                            title="Eliminar archivo"
                          >
                            <X className="w-3 h-3" />
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Pie del Panel Izquierdo: Configuración */}
          <div className="p-3 border-t border-white/[0.08] space-y-1.5">
            <button
              onClick={() => setSettingsModalOpen(true)}
              className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs text-slate-400 hover:text-white hover:bg-white/[0.05] transition-all"
            >
              <Settings className="w-4 h-4 text-slate-400" />
              <span>Configuración del Entorno</span>
            </button>
            <button
              onClick={() => setView('landing')}
              className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs text-slate-400 hover:text-white hover:bg-white/[0.05] transition-all"
            >
              <Globe className="w-4 h-4 text-blue-400" />
              <span>Volver al Inicio</span>
            </button>
          </div>
        </aside>

        {/* ==================================================================
            PANEL CENTRAL: CHAT CON LA INTELIGENCIA ARTIFICIAL (DEVIA AI)
            ================================================================== */}
        <section className="w-full lg:w-[40%] xl:w-[38%] border-r border-white/[0.08] bg-[#08080D] flex flex-col min-w-0">
          {/* Cabecera del Chat */}
          <div className="h-11 px-4 border-b border-white/[0.07] flex items-center justify-between bg-[#0B0B12] shrink-0">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-violet-400" />
              <span className="text-xs font-bold tracking-wide text-white">
                Asistente DEVIA AI
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <button
                onClick={() =>
                  sendPromptToAI(
                    'Analiza el código actual, mejora el diseño visual UI/UX haciéndolo más moderno y añade micro-interacciones profesionales.'
                  )
                }
                disabled={isGenerating || !activeProject}
                className="px-2 py-1 rounded-md bg-violet-500/10 hover:bg-violet-500/20 border border-violet-500/30 text-[11px] font-medium text-violet-300 transition-all disabled:opacity-40"
                title="Mejorar diseño automáticamente"
              >
                ✨ Mejorar UI
              </button>
              <button
                onClick={() =>
                  sendPromptToAI(
                    'Explica detalladamente cómo funciona la arquitectura y el código de este proyecto.'
                  )
                }
                disabled={isGenerating || !activeProject}
                className="px-2 py-1 rounded-md bg-blue-500/10 hover:bg-blue-500/20 border border-blue-500/30 text-[11px] font-medium text-blue-300 transition-all disabled:opacity-40"
                title="Explicar código"
              >
                📘 Explicar
              </button>
            </div>
          </div>

          {/* Lista de Mensajes */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {!activeProject ? (
              <div className="h-full flex flex-col items-center justify-center text-center p-6">
                <Sparkles className="w-10 h-10 text-violet-400 mb-3" />
                <p className="text-sm font-semibold text-white mb-1">
                  Crea o selecciona un proyecto
                </p>
                <p className="text-xs text-slate-400 mb-4">
                  Describe una idea abajo para iniciar un nuevo proyecto automáticamente.
                </p>
              </div>
            ) : (
              <>
                {(activeProject.messages || []).map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex flex-col ${
                      msg.role === 'user' ? 'items-end' : 'items-start'
                    }`}
                  >
                    <div
                      className={`max-w-[92%] rounded-2xl px-4 py-3 ${
                        msg.role === 'user'
                          ? 'bg-gradient-to-br from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-950/40'
                          : 'bg-[#111119] border border-white/[0.08] text-slate-200'
                      }`}
                    >
                      {msg.role === 'assistant' && (
                        <div className="flex items-center gap-1.5 mb-2 pb-1.5 border-b border-white/[0.06]">
                          <Cpu className="w-3.5 h-3.5 text-violet-400" />
                          <span className="text-[11px] font-bold text-violet-300">
                            DEVIA AI
                          </span>
                          {msg.updatedFiles && msg.updatedFiles.length > 0 && (
                            <span className="ml-auto text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                              {msg.updatedFiles.length} archivo(s) actualizado(s)
                            </span>
                          )}
                        </div>
                      )}

                      {msg.role === 'user' ? (
                        <div className="text-sm whitespace-pre-wrap leading-relaxed">
                          {msg.content}
                          {msg.attachments && msg.attachments.length > 0 && (
                            <div className="mt-2 flex flex-wrap gap-1">
                              {msg.attachments.map((att, idx) => (
                                <span
                                  key={idx}
                                  className="text-[10px] px-2 py-0.5 rounded bg-black/30 text-blue-200 font-mono"
                                >
                                  📎 {att}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                      ) : (
                        <FormattedMessage content={msg.content} />
                      )}
                    </div>
                  </div>
                ))}

                {/* Respuesta en Streaming / Indicador de generación */}
                {isGenerating && (
                  <div className="flex flex-col items-start">
                    <div className="max-w-[92%] rounded-2xl px-4 py-3 bg-[#111119] border border-violet-500/40 shadow-lg shadow-violet-950/30">
                      <div className="flex items-center gap-2 mb-2 text-xs font-semibold text-violet-300">
                        <RefreshCw className="w-3.5 h-3.5 animate-spin text-blue-400" />
                        <span>DEVIA AI está desarrollando código...</span>
                      </div>
                      {streamingText ? (
                        <FormattedMessage content={streamingText} />
                      ) : (
                        <div className="flex items-center gap-1.5 py-2">
                          <span className="w-2 h-2 rounded-full bg-blue-400 animate-bounce" />
                          <span
                            className="w-2 h-2 rounded-full bg-indigo-400 animate-bounce"
                            style={{ animationDelay: '150ms' }}
                          />
                          <span
                            className="w-2 h-2 rounded-full bg-violet-400 animate-bounce"
                            style={{ animationDelay: '300ms' }}
                          />
                        </div>
                      )}
                    </div>
                  </div>
                )}
                <div ref={chatEndRef} />
              </>
            )}
          </div>

          {/* Alerta de Errores Detectados en Sandbox */}
          {errorCount > 0 && (
            <div className="mx-3 mb-2 px-3 py-2 rounded-xl bg-rose-500/10 border border-rose-500/30 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs text-rose-300 truncate">
                <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0" />
                <span className="truncate">
                  {errorCount} error(es) detectado(s) en la vista previa
                </span>
              </div>
              <button
                onClick={() => {
                  const errorsText = sandboxLogs
                    .filter((l) => l.level === 'error')
                    .map((l) => l.message)
                    .join('\n');
                  sendPromptToAI(
                    `Detecté los siguientes errores en la consola de ejecución. Por favor corrígelos y devuelve el código arreglado:\n${errorsText}`
                  );
                }}
                disabled={isGenerating}
                className="px-2.5 py-1 rounded-lg bg-rose-600 hover:bg-rose-500 text-[11px] font-bold text-white shrink-0 transition-all"
              >
                Corregir con IA
              </button>
            </div>
          )}

          {/* Cuadro de Entrada de Instrucciones */}
          <div className="p-3 border-t border-white/[0.08] bg-[#0A0A10]">
            {attachedFiles.length > 0 && (
              <div className="flex flex-wrap gap-1.5 mb-2">
                {attachedFiles.map((f, idx) => (
                  <span
                    key={idx}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-blue-500/15 border border-blue-500/30 text-xs text-blue-300 font-mono"
                  >
                    <FileText className="w-3 h-3" />
                    {f.name}
                    <button
                      onClick={() =>
                        setAttachedFiles((prev) => prev.filter((_, i) => i !== idx))
                      }
                      className="hover:text-white"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                ))}
              </div>
            )}

            <div className="rounded-2xl bg-[#12121B] border border-white/10 focus-within:border-violet-500/60 p-2.5 transition-all">
              <textarea
                rows={2}
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    sendPromptToAI(chatInput);
                  }
                }}
                placeholder="Describe qué crear, modificar o corregir..."
                className="w-full bg-transparent text-sm text-white placeholder-slate-500 resize-none focus:outline-none leading-relaxed"
              />

              <div className="flex items-center justify-between pt-2 mt-1 border-t border-white/[0.06]">
                <div className="flex items-center gap-1">
                  <input
                    ref={fileInputRef}
                    type="file"
                    multiple
                    accept=".html,.css,.js,.jsx,.ts,.tsx,.py,.sql,.json,.md,.txt"
                    onChange={handleAttachFiles}
                    className="hidden"
                  />
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-colors flex items-center gap-1 text-xs"
                    title="Adjuntar archivos de código o texto"
                  >
                    <Paperclip className="w-4 h-4" />
                    <span className="hidden sm:inline">Adjuntar</span>
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      sendPromptToAI(
                        'Revisa todo el código en busca de posibles errores, vulnerabilidades o problemas de rendimiento y optimízalo.'
                      )
                    }
                    disabled={isGenerating || !activeProject}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-amber-300 hover:bg-white/5 transition-colors flex items-center gap-1 text-xs disabled:opacity-40"
                    title="Detectar y corregir errores"
                  >
                    <Bug className="w-4 h-4" />
                    <span className="hidden sm:inline">Depurar</span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => sendPromptToAI(chatInput)}
                  disabled={isGenerating || !chatInput.trim()}
                  className="flex items-center gap-1.5 px-4 py-1.5 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 text-xs font-bold text-white shadow-md disabled:opacity-40 transition-all cursor-pointer"
                >
                  <span>Enviar</span>
                  <Send className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* ==================================================================
            PANEL DERECHO: VISTA PREVIA SANDBOX, EDITOR DE CÓDIGO Y ESTRUCTURA
            ================================================================== */}
        <section
          className={`${
            isFullscreenPreview
              ? 'fixed inset-0 z-50 bg-[#050508]'
              : 'hidden lg:flex flex-1'
          } flex-col bg-[#06060A] min-w-0`}
        >
          {/* Barra de Herramientas del Panel Derecho */}
          <div className="h-11 px-3 border-b border-white/[0.08] bg-[#0B0B12] flex items-center justify-between shrink-0">
            <div className="flex items-center gap-1 bg-black/40 p-1 rounded-lg border border-white/[0.06]">
              <button
                onClick={() => setRightTab('preview')}
                className={`flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-semibold transition-all ${
                  rightTab === 'preview'
                    ? 'bg-gradient-to-r from-blue-600 to-violet-600 text-white shadow'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Eye className="w-3.5 h-3.5" />
                <span>Vista Previa</span>
              </button>

              <button
                onClick={() => setRightTab('code')}
                className={`flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-semibold transition-all ${
                  rightTab === 'code'
                    ? 'bg-gradient-to-r from-blue-600 to-violet-600 text-white shadow'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Code2 className="w-3.5 h-3.5" />
                <span>Código</span>
              </button>

              <button
                onClick={() => setRightTab('structure')}
                className={`flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-semibold transition-all ${
                  rightTab === 'structure'
                    ? 'bg-gradient-to-r from-blue-600 to-violet-600 text-white shadow'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Layers className="w-3.5 h-3.5" />
                <span>Estructura</span>
              </button>
            </div>

            {/* Botones de Ejecución y Consola */}
            <div className="flex items-center gap-1.5">
              <button
                onClick={() => {
                  setSandboxLogs([]);
                  setPreviewKey((k) => k + 1);
                  setRightTab('preview');
                  addToast('Entorno Sandbox ejecutado', 'info');
                }}
                className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/30 text-xs font-semibold text-emerald-300 transition-all"
              >
                <Play className="w-3.5 h-3.5" />
                <span>Ejecutar</span>
              </button>

              <button
                onClick={() => setConsoleOpen(!consoleOpen)}
                className={`flex items-center gap-1 px-2.5 py-1 rounded-lg border text-xs font-medium transition-all ${
                  consoleOpen
                    ? 'bg-white/10 border-white/20 text-white'
                    : 'bg-white/[0.03] border-white/10 text-slate-400 hover:text-white'
                }`}
              >
                <Terminal className="w-3.5 h-3.5" />
                <span>Consola ({sandboxLogs.length})</span>
              </button>

              <button
                onClick={() => setIsFullscreenPreview(!isFullscreenPreview)}
                className="p-1.5 rounded-lg bg-white/[0.03] hover:bg-white/10 border border-white/10 text-slate-400 hover:text-white transition-all"
                title={isFullscreenPreview ? 'Salir de pantalla completa' : 'Expandir vista'}
              >
                {isFullscreenPreview ? (
                  <Minimize2 className="w-3.5 h-3.5" />
                ) : (
                  <Maximize2 className="w-3.5 h-3.5" />
                )}
              </button>
            </div>
          </div>

          {/* Contenido Dinámico según Pestaña */}
          <div className="flex-1 flex flex-col overflow-hidden relative">
            {rightTab === 'preview' && (
              <div className="flex-1 bg-white relative">
                <iframe
                  key={previewKey}
                  title="DEVIA AI Sandbox Preview"
                  srcDoc={sandboxSrcDoc}
                  sandbox="allow-scripts allow-forms allow-modals allow-popups"
                  className="w-full h-full border-0 bg-[#050508]"
                />
              </div>
            )}

            {rightTab === 'code' && activeProject && (
              <div className="flex-1 flex flex-col overflow-hidden bg-[#07070C]">
                {/* Pestañas de Archivos Abiertos */}
                <div className="flex items-center gap-1 px-3 py-2 bg-[#0B0B12] border-b border-white/[0.07] overflow-x-auto">
                  {Object.keys(activeProject.files || {}).map((fname) => (
                    <button
                      key={fname}
                      onClick={() => setSelectedFile(fname)}
                      className={`px-3 py-1 rounded-lg font-mono text-xs transition-all shrink-0 ${
                        selectedFile === fname
                          ? 'bg-blue-600/20 text-blue-300 border border-blue-500/40 font-semibold'
                          : 'text-slate-400 hover:text-white hover:bg-white/5'
                      }`}
                    >
                      {fname}
                    </button>
                  ))}
                  <button
                    onClick={() => setNewFileModalOpen(true)}
                    className="px-2 py-1 rounded-lg text-xs text-slate-400 hover:text-white hover:bg-white/5"
                    title="Añadir archivo"
                  >
                    +
                  </button>
                </div>

                {/* Editor de Código Interactivo */}
                <div className="flex-1 relative flex overflow-hidden">
                  <textarea
                    value={activeProject.files?.[selectedFile] || ''}
                    onChange={(e) => handleFileContentChange(e.target.value)}
                    spellCheck={false}
                    className="w-full h-full p-4 bg-[#07070C] text-slate-200 font-mono text-xs sm:text-sm leading-relaxed resize-none focus:outline-none selection:bg-blue-600/40"
                  />
                </div>
              </div>
            )}

            {rightTab === 'structure' && activeProject && (
              <div className="flex-1 overflow-y-auto p-6 space-y-6">
                <div>
                  <h3 className="text-lg font-bold text-white mb-1">
                    Arquitectura del Proyecto
                  </h3>
                  <p className="text-xs text-slate-400">
                    Estructura de archivos sincronizada en tiempo real y lista para exportar en ZIP.
                  </p>
                </div>

                <div className="rounded-2xl bg-[#0D0D15] border border-white/10 p-4 space-y-2">
                  {Object.entries(activeProject.files || {}).map(([fname, content]) => (
                    <div
                      key={fname}
                      onClick={() => {
                        setSelectedFile(fname);
                        setRightTab('code');
                      }}
                      className="flex items-center justify-between p-3 rounded-xl bg-white/[0.02] hover:bg-white/[0.06] border border-white/[0.05] cursor-pointer transition-all"
                    >
                      <div className="flex items-center gap-3">
                        <FileCode className="w-4 h-4 text-blue-400" />
                        <div>
                          <p className="text-xs font-mono font-semibold text-white">{fname}</p>
                          <p className="text-[11px] text-slate-500">
                            {String(content).split('\n').length} líneas •{' '}
                            {new Blob([String(content)]).size} bytes
                          </p>
                        </div>
                      </div>
                      <span className="text-xs text-violet-400 font-medium">Editar →</span>
                    </div>
                  ))}
                </div>

                {activeProject.files?.['README.md'] && (
                  <div className="rounded-2xl bg-[#0D0D15] border border-white/10 p-5">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                      Documentación (README.md)
                    </h4>
                    <FormattedMessage content={activeProject.files['README.md']} />
                  </div>
                )}
              </div>
            )}

            {/* Consola de Salida del Sandbox */}
            {consoleOpen && (
              <div className="h-44 border-t border-white/15 bg-[#07070B] flex flex-col shrink-0">
                <div className="px-3 py-1.5 border-b border-white/10 flex items-center justify-between bg-[#0C0C14]">
                  <span className="text-[11px] font-mono font-bold text-slate-300">
                    CONSOLA SANDBOX AISLADA
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setSandboxLogs([])}
                      className="text-[11px] text-slate-400 hover:text-white"
                    >
                      Limpiar
                    </button>
                    <button
                      onClick={() => setConsoleOpen(false)}
                      className="text-slate-400 hover:text-white"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
                <div className="flex-1 overflow-y-auto p-2.5 font-mono text-xs space-y-1">
                  {sandboxLogs.length === 0 ? (
                    <p className="text-slate-600 italic">
                      Sin registros de consola. Ejecuta tu aplicación para ver salidas o errores.
                    </p>
                  ) : (
                    sandboxLogs.map((log) => (
                      <div
                        key={log.id}
                        className={`flex items-start gap-2 ${
                          log.level === 'error'
                            ? 'text-rose-400'
                            : log.level === 'warn'
                            ? 'text-amber-300'
                            : 'text-slate-300'
                        }`}
                      >
                        <span className="text-slate-600 shrink-0">[{log.time}]</span>
                        <span className="break-all">{log.message}</span>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>
        </section>
      </div>

      {/* Barra Móvil Inferior para alternar entre Chat y Vista Previa en pantallas pequeñas */}
      <div className="lg:hidden h-12 border-t border-white/10 bg-[#0A0A10] flex items-center justify-around shrink-0">
        <button
          onClick={() => setIsFullscreenPreview(false)}
          className={`flex items-center gap-1.5 text-xs font-semibold ${
            !isFullscreenPreview ? 'text-blue-400' : 'text-slate-400'
          }`}
        >
          <Sparkles className="w-4 h-4" />
          <span>Chat IA</span>
        </button>
        <button
          onClick={() => {
            setRightTab('preview');
            setIsFullscreenPreview(true);
          }}
          className={`flex items-center gap-1.5 text-xs font-semibold ${
            isFullscreenPreview && rightTab === 'preview' ? 'text-blue-400' : 'text-slate-400'
          }`}
        >
          <Eye className="w-4 h-4" />
          <span>Vista Previa</span>
        </button>
        <button
          onClick={() => {
            setRightTab('code');
            setIsFullscreenPreview(true);
          }}
          className={`flex items-center gap-1.5 text-xs font-semibold ${
            isFullscreenPreview && rightTab === 'code' ? 'text-blue-400' : 'text-slate-400'
          }`}
        >
          <Code2 className="w-4 h-4" />
          <span>Código</span>
        </button>
      </div>

      {/* Modales y Notificaciones */}
      {renderModals()}
      {renderToasts()}
    </div>
  );

  // ==========================================================================
  // RENDERIZADO DE MODALES (AUTH, PERFIL, HISTORIAL, NUEVO ARCHIVO, CONFIG)
  // ==========================================================================
  function renderModals() {
    return (
      <>
        {/* MODAL DE AUTENTICACIÓN (REGISTRO, LOGIN, RECUPERACIÓN) */}
        {authModalOpen && (
          <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-center justify-center p-4">
            <div className="w-full max-w-md rounded-3xl bg-[#0E0E16] border border-white/15 p-6 sm:p-8 shadow-2xl relative">
              <button
                onClick={() => setAuthModalOpen(false)}
                className="absolute top-5 right-5 p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="mb-6">
                <DeviaLogo size="sm" />
                <h3 className="text-xl font-bold text-white mt-4">
                  {authMode === 'register'
                    ? 'Crea tu cuenta de desarrollador'
                    : authMode === 'reset'
                    ? 'Recuperar contraseña'
                    : 'Bienvenido de nuevo'}
                </h3>
                <p className="text-xs text-slate-400 mt-1">
                  {authMode === 'register'
                    ? 'Guarda tus proyectos en la nube y sincroniza tu historial.'
                    : authMode === 'reset'
                    ? 'Te enviaremos un enlace seguro para restablecer tu acceso.'
                    : 'Accede a tu espacio de trabajo y proyectos guardados.'}
                </p>
              </div>

              {authError && (
                <div className="mb-4 p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-xs text-rose-300">
                  {authError}
                </div>
              )}

              <form onSubmit={handleAuthSubmit} className="space-y-4">
                {authMode === 'register' && (
                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1.5">
                      Nombre completo
                    </label>
                    <input
                      type="text"
                      required
                      value={authName}
                      onChange={(e) => setAuthName(e.target.value)}
                      placeholder="Alex Rivera"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-sm text-white focus:outline-none focus:border-blue-500"
                    />
                  </div>
                )}

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1.5">
                    Correo electrónico
                  </label>
                  <input
                    type="email"
                    required
                    value={authEmail}
                    onChange={(e) => setAuthEmail(e.target.value)}
                    placeholder="dev@empresa.com"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-sm text-white focus:outline-none focus:border-blue-500"
                  />
                </div>

                {authMode !== 'reset' && (
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <label className="text-xs font-medium text-slate-300">Contraseña</label>
                      {authMode === 'login' && (
                        <button
                          type="button"
                          onClick={() => setAuthMode('reset')}
                          className="text-[11px] text-blue-400 hover:underline"
                        >
                          ¿Olvidaste tu contraseña?
                        </button>
                      )}
                    </div>
                    <input
                      type="password"
                      required
                      value={authPassword}
                      onChange={(e) => setAuthPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-sm text-white focus:outline-none focus:border-blue-500"
                    />
                  </div>
                )}

                <button
                  type="submit"
                  disabled={authLoading}
                  className="w-full py-3 rounded-xl font-bold text-sm text-white bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 shadow-lg transition-all disabled:opacity-50"
                >
                  {authLoading
                    ? 'Procesando...'
                    : authMode === 'register'
                    ? 'Crear Cuenta'
                    : authMode === 'reset'
                    ? 'Enviar Enlace'
                    : 'Iniciar Sesión'}
                </button>
              </form>

              <div className="mt-5 pt-4 border-t border-white/10 text-center text-xs text-slate-400">
                {authMode === 'register' ? (
                  <>
                    ¿Ya tienes cuenta?{' '}
                    <button
                      onClick={() => setAuthMode('login')}
                      className="text-blue-400 font-semibold hover:underline"
                    >
                      Inicia sesión
                    </button>
                  </>
                ) : (
                  <>
                    ¿No tienes cuenta?{' '}
                    <button
                      onClick={() => setAuthMode('register')}
                      className="text-blue-400 font-semibold hover:underline"
                    >
                      Regístrate gratis
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        )}

        {/* MODAL DE PERFIL DE USUARIO Y CUENTA */}
        {profileModalOpen && (
          <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-center justify-center p-4">
            <div className="w-full max-w-md rounded-3xl bg-[#0E0E16] border border-white/15 p-6 shadow-2xl relative">
              <button
                onClick={() => setProfileModalOpen(false)}
                className="absolute top-5 right-5 p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-3.5 mb-6">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-600 to-violet-600 flex items-center justify-center text-lg font-bold text-white">
                  {(user?.displayName || user?.email || 'D')[0].toUpperCase()}
                </div>
                <div>
                  <h3 className="text-base font-bold text-white">
                    {user?.isAnonymous
                      ? 'Sesión de Invitado Activa'
                      : user?.displayName || 'Desarrollador DEVIA'}
                  </h3>
                  <p className="text-xs text-slate-400">
                    {user?.email || `ID: ${user?.uid?.slice(0, 14)}...`}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 mb-6">
                <div className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/10">
                  <span className="text-xs text-slate-400">Proyectos Guardados</span>
                  <p className="text-xl font-extrabold text-white mt-1">{projects.length}</p>
                </div>
                <div className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/10">
                  <span className="text-xs text-slate-400">Estado del Motor</span>
                  <p className="text-sm font-bold text-emerald-400 mt-1.5 flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-400" /> Conectado
                  </p>
                </div>
              </div>

              <div className="space-y-2.5">
                {user?.isAnonymous ? (
                  <button
                    onClick={() => {
                      setProfileModalOpen(false);
                      setAuthMode('register');
                      setAuthModalOpen(true);
                    }}
                    className="w-full py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 text-xs font-bold text-white"
                  >
                    Vincular Correo y Guardar Cuenta Permanente
                  </button>
                ) : (
                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-rose-500/15 hover:bg-rose-500/25 border border-rose-500/30 text-xs font-bold text-rose-300 transition-all"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>Cerrar Sesión</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        )}

        {/* MODAL DE HISTORIAL DE VERSIONES */}
        {historyModalOpen && activeProject && (
          <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-center justify-center p-4">
            <div className="w-full max-w-lg rounded-3xl bg-[#0E0E16] border border-white/15 p-6 shadow-2xl relative">
              <button
                onClick={() => setHistoryModalOpen(false)}
                className="absolute top-5 right-5 p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-2.5 mb-4">
                <History className="w-5 h-5 text-violet-400" />
                <h3 className="text-lg font-bold text-white">Historial de Cambios</h3>
              </div>

              <div className="space-y-2 max-h-80 overflow-y-auto pr-1">
                {(activeProject.versions || []).length === 0 ? (
                  <p className="text-xs text-slate-400 py-6 text-center">
                    No hay instantáneas guardadas aún.
                  </p>
                ) : (
                  (activeProject.versions || []).map((ver) => (
                    <div
                      key={ver.id}
                      className="flex items-center justify-between p-3 rounded-xl bg-white/[0.03] border border-white/10"
                    >
                      <div>
                        <p className="text-xs font-bold text-white">{ver.label}</p>
                        <p className="text-[11px] text-slate-400">
                          {new Date(ver.timestamp).toLocaleString()} •{' '}
                          {Object.keys(ver.files || {}).length} archivos
                        </p>
                      </div>
                      <button
                        onClick={() => restoreVersionSnapshot(ver)}
                        className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-blue-600/20 hover:bg-blue-600/30 border border-blue-500/30 text-xs font-semibold text-blue-300 transition-all"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        <span>Restaurar</span>
                      </button>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        )}

        {/* MODAL DE NUEVO ARCHIVO */}
        {newFileModalOpen && (
          <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-center justify-center p-4">
            <div className="w-full max-w-sm rounded-2xl bg-[#0E0E16] border border-white/15 p-5 shadow-2xl">
              <h3 className="text-base font-bold text-white mb-3">Crear Nuevo Archivo</h3>
              <form onSubmit={handleCreateFile} className="space-y-4">
                <input
                  autoFocus
                  type="text"
                  value={newFileName}
                  onChange={(e) => setNewFileName(e.target.value)}
                  placeholder="ej. utils.js, schema.sql, api.py"
                  className="w-full px-3.5 py-2 rounded-xl bg-white/[0.04] border border-white/10 text-sm font-mono text-white focus:outline-none focus:border-blue-500"
                />
                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setNewFileModalOpen(false)}
                    className="px-3.5 py-1.5 rounded-lg text-xs text-slate-400 hover:text-white"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-xs font-bold text-white"
                  >
                    Crear Archivo
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* MODAL DE CONFIGURACIÓN */}
        {settingsModalOpen && (
          <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-center justify-center p-4">
            <div className="w-full max-w-md rounded-3xl bg-[#0E0E16] border border-white/15 p-6 shadow-2xl relative">
              <button
                onClick={() => setSettingsModalOpen(false)}
                className="absolute top-5 right-5 p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10"
              >
                <X className="w-5 h-5" />
              </button>
              <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                <Settings className="w-5 h-5 text-blue-400" />
                <span>Configuración del Entorno</span>
              </h3>

              <div className="space-y-4 text-xs">
                <div className="flex items-center justify-between p-3.5 rounded-xl bg-white/[0.03] border border-white/10">
                  <div>
                    <p className="font-bold text-white">Guardado Automático en la Nube</p>
                    <p className="text-slate-400 mt-0.5">
                      Sincroniza cada cambio de código al instante.
                    </p>
                  </div>
                  <button
                    onClick={() => setAutoSave(!autoSave)}
                    className={`w-11 h-6 rounded-full transition-colors p-0.5 ${
                      autoSave ? 'bg-blue-600' : 'bg-slate-700'
                    }`}
                  >
                    <div
                      className={`w-5 h-5 rounded-full bg-white transition-transform ${
                        autoSave ? 'translate-x-5' : 'translate-x-0'
                      }`}
                    />
                  </button>
                </div>

                <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/10">
                  <p className="font-bold text-white">Seguridad & Sandbox Aislado</p>
                  <p className="text-slate-400 mt-1 leading-relaxed">
                    Todas las vistas previas se ejecutan en un entorno iframe aislado (`sandbox`) y las claves de API permanecen protegidas fuera del código cliente generado.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </>
    );
  }

  function renderToasts() {
    return (
      <div className="fixed bottom-4 right-4 z-[60] flex flex-col gap-2 pointer-events-none">
        {toasts.map((t) => (
          <div
            key={t.id}
            className={`px-4 py-2.5 rounded-xl border backdrop-blur-xl shadow-xl text-xs font-semibold flex items-center gap-2 animate-fade-in ${
              t.type === 'error'
                ? 'bg-rose-950/90 border-rose-500/40 text-rose-200'
                : t.type === 'success'
                ? 'bg-emerald-950/90 border-emerald-500/40 text-emerald-200'
                : 'bg-[#12121C]/95 border-blue-500/40 text-blue-200'
            }`}
          >
            <Sparkle className="w-3.5 h-3.5 shrink-0" />
            <span>{t.message}</span>
          </div>
        ))}
      </div>
    );
  }
}