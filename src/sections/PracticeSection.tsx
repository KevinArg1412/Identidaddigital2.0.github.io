import { useEffect, useRef, useState } from 'react';
import { 
  Gamepad2, 
  Search, 
  ShieldCheck, 
  AlertTriangle, 
  CheckCircle2,
  ExternalLink,
  Eye,
  Brain,
  UserCheck,
  XCircle
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';

interface ChecklistItem {
  id: string;
  text: string;
  checked: boolean;
}

interface DetectiveCase {
  id: number;
  title: string;
  content: string;
  clues: string[];
  isFake: boolean;
  explanation: string;
}

const egoSurfingTasks: ChecklistItem[] = [
  { id: '1', text: 'Busca tu nombre completo en Google', checked: false },
  { id: '2', text: 'Revisa las imágenes asociadas a tu nombre', checked: false },
  { id: '3', text: 'Verifica qué redes sociales aparecen', checked: false },
  { id: '4', text: 'Busca tu nombre entre comillas ("Nombre Apellido")', checked: false },
  { id: '5', text: 'Revisa si hay información que no reconoces', checked: false },
  { id: '6', text: 'Configura alertas de Google para tu nombre', checked: false },
  { id: '7', text: 'Analiza la privacidad de tus perfiles', checked: false },
  { id: '8', text: 'Decide qué información quieres que sea pública', checked: false },
];

const detectiveCases: DetectiveCase[] = [
  {
    id: 1,
    title: 'La Noticia Viral',
    content: '"Científicos de la Universidad de XYZ descubren que el chocolate cura el resfriado común. El estudio, publicado ayer, afirma que comer 100g de chocolate oscuro al día elimina todos los síntomas en 24 horas."',
    clues: [
      'No menciona nombres de científicos específicos',
      'No hay enlace al estudio original',
      'La afirmación suena demasiado buena para ser verdad',
      'Universidad "XYZ" - nombre genérico',
    ],
    isFake: true,
    explanation: 'Noticia falsa. Carece de fuentes verificables, usa un nombre de universidad genérico y hace afirmaciones exageradas sin evidencia científica.',
  },
  {
    id: 2,
    title: 'El Mensaje de Emergencia',
    content: '"ALERTA: La policía advierte sobre una nueva banda de secuestradores que usa señales de humo de colores para marcar casas. Si ves humo azul cerca de tu hogar, llama inmediatamente al 911. Comparte para salvar vidas."',
    clues: [
      'Mensaje alarmista diseñado para compartir rápido',
      'No hay fuente oficial de la policía',
      'La información no aparece en medios de comunicación',
      'Táctica común de desinformación viral',
    ],
    isFake: true,
    explanation: 'Mensaje de cadena falso. La policía no ha emitido tal alerta. Estos mensajes buscan crear pánico y se propagan mediante el miedo.',
  },
  {
    id: 3,
    title: 'La Oferta Increíble',
    content: '"Gana un iPhone 15 Pro completamente gratis. Solo necesitas dar like a esta publicación, compartir en tu muro y etiquetar a 5 amigos. Los ganadores serán anunciados mañana. ¡Participa ya!"',
    clues: [
      'Pide acciones que aumentan la visibilidad',
      'No hay términos y condiciones claros',
      'La página no es oficial de Apple',
      'Demasiado bueno para ser verdad',
    ],
    isFake: true,
    explanation: 'Estafa típica de redes sociales. Busca obtener engagement falso o recolectar datos personales. Las empresas legítimas no realizan sorteos de esta manera.',
  },
];

const digitalCitizenTasks: ChecklistItem[] = [
  { id: 'c1', text: 'Uso contraseñas únicas y fuertes para cada cuenta', checked: false },
  { id: 'c2', text: 'Tengo activada la verificación en dos pasos', checked: false },
  { id: 'c3', text: 'Reviso la configuración de privacidad mensualmente', checked: false },
  { id: 'c4', text: 'No comparto información personal con desconocidos', checked: false },
  { id: 'c5', text: 'Verifico la información antes de compartirla', checked: false },
  { id: 'c6', text: 'Respeto las opiniones de otros en línea', checked: false },
  { id: 'c7', text: 'Reporto contenido inapropiado o dañino', checked: false },
  { id: 'c8', text: 'Mantengo mis dispositivos actualizados', checked: false },
];

export function PracticeSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [egoTasks, setEgoTasks] = useState(egoSurfingTasks);
  const [citizenTasks, setCitizenTasks] = useState(digitalCitizenTasks);
  const [activeCase, setActiveCase] = useState<DetectiveCase | null>(null);
  const [caseRevealed, setCaseRevealed] = useState(false);
  const [userGuess, setUserGuess] = useState<boolean | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const toggleEgoTask = (id: string) => {
    setEgoTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, checked: !task.checked } : task
      )
    );
  };

  const toggleCitizenTask = (id: string) => {
    setCitizenTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, checked: !task.checked } : task
      )
    );
  };

  const egoProgress = Math.round((egoTasks.filter((t) => t.checked).length / egoTasks.length) * 100);
  const citizenProgress = Math.round((citizenTasks.filter((t) => t.checked).length / citizenTasks.length) * 100);

  const openCase = (caseItem: DetectiveCase) => {
    setActiveCase(caseItem);
    setCaseRevealed(false);
    setUserGuess(null);
  };

  const closeCase = () => {
    setActiveCase(null);
    setCaseRevealed(false);
    setUserGuess(null);
  };

  return (
    <section
      id="practica"
      ref={sectionRef}
      className="relative py-24 md:py-32 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background to-background" />
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-neon-emerald/30 to-transparent" />
      
      {/* Glow Effects */}
      <div className="glow-sphere w-96 h-96 bg-neon-emerald/15 top-1/4 -right-48" />
      <div className="glow-sphere w-80 h-80 bg-neon-blue/15 bottom-1/3 -left-40" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6">
            <Gamepad2 className="w-4 h-4 text-neon-emerald" />
            <span className="text-sm text-white/80">Aprende Jugando</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6">
            <span className="text-white">Zona</span>{' '}
            <span className="text-gradient">Práctica</span>
          </h2>
          <p className="text-lg text-white/60 max-w-2xl mx-auto">
            Pon a prueba tus conocimientos con actividades interactivas
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Egosurfing Activity */}
          <div
            className={`transition-all duration-700 delay-100 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <div className="glass rounded-2xl p-6 sm:p-8 border border-white/10 h-full">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-xl bg-neon-blue/20 flex items-center justify-center neon-border-blue">
                  <Search className="w-7 h-7 text-neon-blue" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">Egosurfing</h3>
                  <p className="text-sm text-white/60">Descubre tu huella digital</p>
                </div>
              </div>

              <p className="text-white/70 mb-6">
                El <span className="text-neon-blue font-medium">egosurfing</span> es la práctica de 
                buscar tu propio nombre en internet para descubrir qué información sobre ti está 
                disponible públicamente. Completa estas tareas:
              </p>

              {/* Progress */}
              <div className="mb-6">
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-white/60">Progreso</span>
                  <span className="text-neon-blue font-semibold">{egoProgress}%</span>
                </div>
                <Progress value={egoProgress} className="h-2 bg-white/10" />
              </div>

              {/* Checklist */}
              <div className="space-y-3 max-h-80 overflow-y-auto pr-2">
                {egoTasks.map((task) => (
                  <button
                    key={task.id}
                    onClick={() => toggleEgoTask(task.id)}
                    className={`w-full flex items-start gap-3 p-3 rounded-lg border transition-all duration-300 text-left ${
                      task.checked
                        ? 'bg-neon-blue/10 border-neon-blue/30'
                        : 'bg-white/5 border-white/10 hover:border-white/20'
                    }`}
                  >
                    <div
                      className={`w-5 h-5 rounded border flex items-center justify-center flex-shrink-0 mt-0.5 transition-colors ${
                        task.checked
                          ? 'bg-neon-blue border-neon-blue'
                          : 'border-white/30'
                      }`}
                    >
                      {task.checked && <CheckCircle2 className="w-3.5 h-3.5 text-white" />}
                    </div>
                    <span
                      className={`text-sm ${
                        task.checked ? 'text-white/80 line-through' : 'text-white/70'
                      }`}
                    >
                      {task.text}
                    </span>
                  </button>
                ))}
              </div>

              {egoProgress === 100 && (
                <div className="mt-6 p-4 rounded-xl bg-neon-emerald/10 border border-neon-emerald/30 animate-fade-in">
                  <div className="flex items-center gap-2 text-neon-emerald">
                    <CheckCircle2 className="w-5 h-5" />
                    <span className="font-semibold">¡Excelente trabajo!</span>
                  </div>
                  <p className="text-sm text-white/60 mt-1">
                    Ahora conoces mejor tu presencia digital. Recuerda revisar periódicamente.
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Detectives de Desinformación */}
          <div
            className={`transition-all duration-700 delay-200 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <div className="glass rounded-2xl p-6 sm:p-8 border border-white/10 h-full">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-xl bg-neon-violet/20 flex items-center justify-center neon-border-violet">
                  <Brain className="w-7 h-7 text-neon-violet" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">Detectives de Desinformación</h3>
                  <p className="text-sm text-white/60">Identifica noticias falsas</p>
                </div>
              </div>

              <p className="text-white/70 mb-6">
                Pon a prueba tu capacidad para detectar <span className="text-neon-violet font-medium">desinformación</span>. 
                Analiza cada caso y decide si es información veraz o falsa.
              </p>

              {/* Cases */}
              <div className="space-y-4">
                {detectiveCases.map((caseItem) => (
                  <button
                    key={caseItem.id}
                    onClick={() => openCase(caseItem)}
                    className="w-full p-4 rounded-xl bg-white/5 border border-white/10 hover:border-neon-violet/50 transition-all duration-300 text-left group"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-neon-violet/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                          <AlertTriangle className="w-5 h-5 text-neon-violet" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-white group-hover:text-neon-violet transition-colors">
                            Caso #{caseItem.id}: {caseItem.title}
                          </h4>
                          <p className="text-sm text-white/50">Haz clic para investigar</p>
                        </div>
                      </div>
                      <ExternalLink className="w-5 h-5 text-white/30 group-hover:text-neon-violet transition-colors" />
                    </div>
                  </button>
                ))}
              </div>

              <div className="mt-6 p-4 rounded-xl bg-white/5 border border-white/10">
                <div className="flex items-center gap-2 mb-2">
                  <Eye className="w-5 h-5 text-neon-emerald" />
                  <span className="font-semibold text-white">Consejo Pro</span>
                </div>
                <p className="text-sm text-white/60">
                  Busca siempre fuentes primarias, verifica fechas, autores y cruza la información 
                  con múltiples medios confiables antes de compartir.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Digital Citizen Checklist */}
        <div
          className={`mt-12 transition-all duration-700 delay-300 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="glass rounded-2xl p-6 sm:p-8 border border-white/10">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-xl bg-neon-emerald/20 flex items-center justify-center neon-border-emerald">
                  <UserCheck className="w-7 h-7 text-neon-emerald" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">Ciudadanía Digital Consciente</h3>
                  <p className="text-sm text-white/60">Evalúa tus hábitos digitales</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-2xl font-bold text-neon-emerald">{citizenProgress}%</span>
                <Progress value={citizenProgress} className="w-32 h-3 bg-white/10" />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {citizenTasks.map((task) => (
                <button
                  key={task.id}
                  onClick={() => toggleCitizenTask(task.id)}
                  className={`flex items-start gap-3 p-3 rounded-lg border transition-all duration-300 text-left ${
                    task.checked
                      ? 'bg-neon-emerald/10 border-neon-emerald/30'
                      : 'bg-white/5 border-white/10 hover:border-white/20'
                  }`}
                >
                  <div
                    className={`w-5 h-5 rounded border flex items-center justify-center flex-shrink-0 mt-0.5 transition-colors ${
                      task.checked
                        ? 'bg-neon-emerald border-neon-emerald'
                        : 'border-white/30'
                    }`}
                  >
                    {task.checked && <CheckCircle2 className="w-3.5 h-3.5 text-white" />}
                  </div>
                  <span
                    className={`text-sm ${
                      task.checked ? 'text-white/80' : 'text-white/70'
                    }`}
                  >
                    {task.text}
                  </span>
                </button>
              ))}
            </div>

            {citizenProgress === 100 && (
              <div className="mt-6 text-center p-6 rounded-xl bg-gradient-to-r from-neon-emerald/20 to-neon-blue/20 border border-neon-emerald/30 animate-fade-in">
                <ShieldCheck className="w-12 h-12 text-neon-emerald mx-auto mb-3" />
                <h4 className="text-xl font-bold text-white mb-2">
                  ¡Eres un Ciudadano Digital Ejemplar!
                </h4>
                <p className="text-white/70">
                  Has demostrado excelentes hábitos de seguridad y responsabilidad digital.
                  Sigue así y ayuda a otros a mejorar su ciudadanía digital.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Case Modal */}
      {activeCase && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto glass-strong rounded-2xl p-6 sm:p-8 border border-white/20">
            <button
              onClick={closeCase}
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white/60 hover:text-white hover:bg-white/20 transition-colors"
            >
              ×
            </button>

            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-neon-violet/20 flex items-center justify-center">
                <AlertTriangle className="w-6 h-6 text-neon-violet" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">{activeCase.title}</h3>
                <p className="text-sm text-white/60">Caso #{activeCase.id}</p>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-white/5 border border-white/10 mb-6">
              <p className="text-white/80 italic">{activeCase.content}</p>
            </div>

            {!caseRevealed ? (
              <>
                <h4 className="font-semibold text-white mb-3">Pistas para investigar:</h4>
                <ul className="space-y-2 mb-6">
                  {activeCase.clues.map((clue, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-white/60">
                      <span className="w-1.5 h-1.5 rounded-full bg-neon-violet mt-2 flex-shrink-0" />
                      {clue}
                    </li>
                  ))}
                </ul>

                <div className="flex gap-3">
                  <Button
                    onClick={() => {
                      setUserGuess(true);
                      setCaseRevealed(true);
                    }}
                    className="flex-1 bg-neon-emerald/20 hover:bg-neon-emerald/30 text-neon-emerald border border-neon-emerald/50"
                  >
                    <CheckCircle2 className="w-4 h-4 mr-2" />
                    Es Verdad
                  </Button>
                  <Button
                    onClick={() => {
                      setUserGuess(false);
                      setCaseRevealed(true);
                    }}
                    className="flex-1 bg-red-500/20 hover:bg-red-500/30 text-red-400 border border-red-500/50"
                  >
                    <XCircle className="w-4 h-4 mr-2" />
                    Es Falso
                  </Button>
                </div>
              </>
            ) : (
              <div className="animate-fade-in">
                <div
                  className={`p-4 rounded-xl mb-4 ${
                    userGuess === !activeCase.isFake
                      ? 'bg-neon-emerald/10 border border-neon-emerald/30'
                      : 'bg-red-500/10 border border-red-500/30'
                  }`}
                >
                  <div className="flex items-center gap-2 mb-2">
                    {userGuess === !activeCase.isFake ? (
                      <>
                        <CheckCircle2 className="w-5 h-5 text-neon-emerald" />
                        <span className="font-semibold text-neon-emerald">¡Correcto!</span>
                      </>
                    ) : (
                      <>
                        <XCircle className="w-5 h-5 text-red-400" />
                        <span className="font-semibold text-red-400">Respuesta incorrecta</span>
                      </>
                    )}
                  </div>
                  <p className="text-white/70">{activeCase.explanation}</p>
                </div>

                <Button
                  onClick={closeCase}
                  className="w-full bg-white/10 hover:bg-white/20 text-white"
                >
                  Cerrar caso
                </Button>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
