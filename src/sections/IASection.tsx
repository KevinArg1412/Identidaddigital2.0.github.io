import { useEffect, useRef, useState } from 'react';
import { 
  Brain, 
  BookOpen, 
  Search, 
  Filter, 
  Share2, 
  AlertOctagon,
  Lightbulb,
  CheckCircle2,
  XCircle,
  Cpu
} from 'lucide-react';

const amiPillars = [
  {
    icon: Search,
    title: 'Acceder',
    description: 'Obtener información de múltiples fuentes de manera eficiente y ética',
    color: 'text-neon-blue',
    bgColor: 'bg-neon-blue/10',
    borderColor: 'border-neon-blue/30',
  },
  {
    icon: Filter,
    title: 'Evaluar',
    description: 'Analizar críticamente la información: verificar fuentes, detectar sesgos',
    color: 'text-neon-violet',
    bgColor: 'bg-neon-violet/10',
    borderColor: 'border-neon-violet/30',
  },
  {
    icon: Share2,
    title: 'Crear y Compartir',
    description: 'Producir contenido responsable y difundir información verificada',
    color: 'text-neon-emerald',
    bgColor: 'bg-neon-emerald/10',
    borderColor: 'border-neon-emerald/30',
  },
];

const aiMyths = [
  {
    myth: 'La IA siempre tiene la respuesta correcta',
    reality: 'La IA puede cometer errores y presentar información falsa con confianza',
    isTrue: false,
  },
  {
    myth: 'La IA es imparcial y neutral',
    reality: 'La IA refleja los sesgos presentes en sus datos de entrenamiento',
    isTrue: false,
  },
  {
    myth: 'Debo verificar la información de la IA',
    reality: 'Siempre cruza los datos con fuentes confiables antes de usarla',
    isTrue: true,
  },
  {
    myth: 'La IA puede reemplazar el pensamiento crítico',
    reality: 'La IA es una herramienta; el juicio humano sigue siendo esencial',
    isTrue: false,
  },
];

export function IASection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [revealedMyths, setRevealedMyths] = useState<Set<number>>(new Set());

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

  const toggleMyth = (index: number) => {
    setRevealedMyths((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(index)) {
        newSet.delete(index);
      } else {
        newSet.add(index);
      }
      return newSet;
    });
  };

  return (
    <section
      id="ia"
      ref={sectionRef}
      className="relative py-24 md:py-32 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background to-background" />
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-neon-violet/30 to-transparent" />
      
      {/* Glow Effects */}
      <div className="glow-sphere w-96 h-96 bg-neon-violet/15 top-1/3 -left-48" />
      <div className="glow-sphere w-80 h-80 bg-neon-blue/15 bottom-1/4 -right-40" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6">
            <Cpu className="w-4 h-4 text-neon-violet" />
            <span className="text-sm text-white/80">Inteligencia Artificial y Medios</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6">
            <span className="text-white">IA y</span>{' '}
            <span className="text-gradient">Alfabetización Mediática</span>
          </h2>
          <p className="text-lg text-white/60 max-w-2xl mx-auto">
            Desarrolla habilidades para navegar la información en la era de la IA
          </p>
        </div>

        {/* AMI Pillars */}
        <div className="mb-16">
          <div className={`text-center mb-10 transition-all duration-700 delay-100 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <div className="inline-flex items-center gap-2 mb-4">
              <BookOpen className="w-5 h-5 text-neon-blue" />
              <h3 className="text-xl sm:text-2xl font-bold text-white">
                Alfabetización Mediática e Informacional (AMI)
              </h3>
            </div>
            <p className="text-white/60 max-w-2xl mx-auto">
              La AMI te equipa con las habilidades necesarias para acceder, evaluar y crear 
              información de manera crítica y responsable en el entorno digital.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {amiPillars.map((pillar, index) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className={`group relative transition-all duration-700 ${
                    isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                  }`}
                  style={{ transitionDelay: `${200 + index * 100}ms` }}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className={`relative h-full glass rounded-2xl p-6 border ${pillar.borderColor} transition-all duration-500 hover-lift`}>
                    <div className={`w-14 h-14 rounded-xl ${pillar.bgColor} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                      <Icon className={`w-7 h-7 ${pillar.color}`} />
                    </div>
                    <h4 className={`text-lg font-bold ${pillar.color} mb-2`}>
                      {pillar.title}
                    </h4>
                    <p className="text-white/60 text-sm leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* AI Warning Box */}
        <div
          className={`mb-16 transition-all duration-700 delay-500 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="relative glass-strong rounded-2xl p-6 sm:p-8 border border-red-500/30 overflow-hidden">
            {/* Alert Header */}
            <div className="flex items-center gap-4 mb-6">
              <div className="w-14 h-14 rounded-xl bg-red-500/20 flex items-center justify-center animate-pulse">
                <AlertOctagon className="w-7 h-7 text-red-400" />
              </div>
              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-white">
                  La IA también puede <span className="text-red-400">equivocarse</span>
                </h3>
                <p className="text-white/60 text-sm">
                  Alucinaciones, sesgos y limitaciones de la inteligencia artificial
                </p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {/* Hallucinations */}
              <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                <div className="flex items-center gap-2 mb-3">
                  <Brain className="w-5 h-5 text-neon-violet" />
                  <h4 className="font-semibold text-white">Alucinaciones de IA</h4>
                </div>
                <p className="text-white/60 text-sm leading-relaxed mb-3">
                  Las <span className="text-neon-violet font-medium">alucinaciones</span> ocurren cuando 
                  la IA genera información que parece plausible pero es completamente falsa o inventada. 
                  Esto puede incluir citas falsas, hechos inexistentes o referencias inventadas.
                </p>
                <div className="flex items-start gap-2 p-3 rounded-lg bg-red-500/10 border border-red-500/20">
                  <XCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-white/70">
                    <strong className="text-white">Ejemplo:</strong> Una IA puede inventar un estudio 
                    científico completo con autores, fechas y conclusiones que nunca existieron.
                  </p>
                </div>
              </div>

              {/* Biases */}
              <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                <div className="flex items-center gap-2 mb-3">
                  <Filter className="w-5 h-5 text-neon-blue" />
                  <h4 className="font-semibold text-white">Sesgos en la IA</h4>
                </div>
                <p className="text-white/60 text-sm leading-relaxed mb-3">
                  La IA aprende de datos creados por humanos, por lo que puede reproducir y amplificar 
                  <span className="text-neon-blue font-medium"> sesgos</span> presentes en esos datos: 
                  estereotipos de género, raciales, culturales o políticos.
                </p>
                <div className="flex items-start gap-2 p-3 rounded-lg bg-neon-blue/10 border border-neon-blue/20">
                  <Lightbulb className="w-5 h-5 text-neon-blue flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-white/70">
                    <strong className="text-white">Importante:</strong> La IA no es neutral. 
                    Siempre cuestiona los resultados y considera múltiples perspectivas.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Myth Busting */}
        <div
          className={`transition-all duration-700 delay-600 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="text-center mb-8">
            <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">
              ¿Mito o Realidad?
            </h3>
            <p className="text-white/60 text-sm">
              Haz clic en cada afirmación para descubrir la verdad
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            {aiMyths.map((item, index) => (
              <button
                key={index}
                onClick={() => toggleMyth(index)}
                className={`relative p-4 rounded-xl border text-left transition-all duration-300 ${
                  revealedMyths.has(index)
                    ? item.isTrue
                      ? 'bg-neon-emerald/10 border-neon-emerald/50'
                      : 'bg-red-500/10 border-red-500/50'
                    : 'bg-white/5 border-white/10 hover:border-white/30'
                }`}
              >
                <div className="flex items-start gap-3">
                  <div className={`flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center ${
                    revealedMyths.has(index)
                      ? item.isTrue
                        ? 'bg-neon-emerald/20'
                        : 'bg-red-500/20'
                      : 'bg-white/10'
                  }`}>
                    {revealedMyths.has(index) ? (
                      item.isTrue ? (
                        <CheckCircle2 className="w-4 h-4 text-neon-emerald" />
                      ) : (
                        <XCircle className="w-4 h-4 text-red-400" />
                      )
                    ) : (
                      <span className="text-xs text-white/50">?</span>
                    )}
                  </div>
                  <div>
                    <p className={`text-sm font-medium mb-1 ${
                      revealedMyths.has(index)
                        ? item.isTrue
                          ? 'text-neon-emerald'
                          : 'text-red-400'
                        : 'text-white/80'
                    }`}>
                      {item.myth}
                    </p>
                    {revealedMyths.has(index) && (
                      <p className="text-sm text-white/60 animate-fade-in">
                        {item.reality}
                      </p>
                    )}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
