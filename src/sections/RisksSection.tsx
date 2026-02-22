import { useEffect, useRef, useState } from 'react';
import { 
  AlertTriangle, 
  MessageSquareWarning, 
  UserX, 
  CameraOff, 
  Scale, 
  Gamepad2,
  Shield,
  X
} from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';

interface RiskCard {
  id: string;
  icon: React.ElementType;
  title: string;
  shortDesc: string;
  fullDesc: string;
  examples: string[];
  consequences: string[];
  prevention: string[];
  color: string;
  borderColor: string;
}

const risks: RiskCard[] = [
  {
    id: 'ciberacoso',
    icon: MessageSquareWarning,
    title: 'Ciberacoso',
    shortDesc: 'Acoso y hostigamiento a través de medios digitales',
    fullDesc: 'El ciberacoso es el uso de tecnologías digitales para intimidar, amenazar, hostigar o humillar a una persona de forma repetida. Puede ocurrir en redes sociales, mensajería instantánea, foros o cualquier plataforma online.',
    examples: [
      'Mensajes de odio o amenazas',
      'Difusión de rumores falsos',
      'Exclusión deliberada de grupos',
      'Creación de perfiles falsos para ridiculizar',
    ],
    consequences: [
      'Problemas de salud mental (ansiedad, depresión)',
      'Aislamiento social',
      'Bajo rendimiento académico',
      'En casos graves, ideación suicida',
    ],
    prevention: [
      'No respondas a los agresores',
      'Guarda evidencias (capturas de pantalla)',
      'Bloquea y reporta al acosador',
      'Habla con un adulto de confianza',
    ],
    color: 'text-red-400',
    borderColor: 'hover:border-red-400/50',
  },
  {
    id: 'suplantacion',
    icon: UserX,
    title: 'Suplantación',
    shortDesc: 'Hacerse pasar por otra persona en línea',
    fullDesc: 'La suplantación de identidad (o catfishing) ocurre cuando alguien crea un perfil falso usando la identidad de otra persona o una identidad completamente ficticia con fines engañosos o maliciosos.',
    examples: [
      'Perfiles falsos con fotos robadas',
      'Impersonación de amigos o familiares',
      'Cuentas falsas de celebridades',
      'Identidades ficticias para engañar',
    ],
    consequences: [
      'Daño a la reputación',
      'Pérdida de confianza',
      'Estafas financieras',
      'Manipulación emocional',
    ],
    prevention: [
      'Verifica la identidad antes de interactuar',
      'Desconfía de perfiles sin historial',
      'Usa búsqueda inversa de imágenes',
      'Nunca compartas información personal',
    ],
    color: 'text-orange-400',
    borderColor: 'hover:border-orange-400/50',
  },
  {
    id: 'sextorsion',
    icon: CameraOff,
    title: 'Sextorsión',
    shortDesc: 'Extorsión usando contenido íntimo o sexual',
    fullDesc: 'La sextorsión es un delito que consiste en amenazar con difundir imágenes, videos o información de contenido sexual o íntimo de una persona, a menos que se cumplan ciertas demandas (dinero, más contenido, etc.).',
    examples: [
      'Amenazas con difundir fotos íntimas',
      'Solicitud de dinero para no publicar contenido',
      'Coerción para obtener más material',
      'Manipulación emocional y chantaje',
    ],
    consequences: [
      'Trauma psicológico severo',
      'Daño irreparable a la reputación',
      'Problemas familiares y sociales',
      'Impacto a largo plazo en la salud mental',
    ],
    prevention: [
      'NUNCA compartas contenido íntimo',
      'Desconfía de desconocidos que pidan fotos',
      'Si ocurre: NO pagues, NO cedas',
      'Reporta inmediatamente a autoridades',
    ],
    color: 'text-pink-400',
    borderColor: 'hover:border-pink-400/50',
  },
  {
    id: 'difamacion',
    icon: Scale,
    title: 'Difamación',
    shortDesc: 'Publicación de información falsa que daña la reputación',
    fullDesc: 'La difamación online consiste en publicar declaraciones falsas sobre una persona que dañan su reputación, honor o imagen pública. Incluye calumnias (falsedades escritas) e injurias (ofensas verbales).',
    examples: [
      'Publicaciones falsas en redes sociales',
      'Comentarios difamatorios en foros',
      'Reseñas falsas negativas',
      'Edición de contenido para ridiculizar',
    ],
    consequences: [
      'Daño a la reputación personal',
      'Pérdida de oportunidades',
      'Problemas laborales o académicos',
      'Sufrimiento emocional',
    ],
    prevention: [
      'Piensa antes de publicar',
      'Verifica la información antes de compartir',
      'No participes en difusión de rumores',
      'Guarda evidencias si eres víctima',
    ],
    color: 'text-yellow-400',
    borderColor: 'hover:border-yellow-400/50',
  },
  {
    id: 'videojuegos',
    icon: Gamepad2,
    title: 'Riesgos en Videojuegos',
    shortDesc: 'Amenazas dentro del entorno de juegos online',
    fullDesc: 'Los videojuegos online presentan riesgos específicos como el grooming (acercamiento de adultos con fines sexuales), ciberacoso entre jugadores, adicción, estafas con microtransacciones y exposición a contenido inapropiado.',
    examples: [
      'Grooming en chats de juegos',
      'Ciberbullying entre jugadores',
      'Estafas con compras in-game',
      'Contenido violento o inapropiado',
    ],
    consequences: [
      'Adicción y aislamiento',
      'Contacto con personas peligrosas',
      'Gasto excesivo de dinero',
      'Normalización de violencia',
    ],
    prevention: [
      'Juega solo con personas conocidas',
      'Configura privacidad y controles parentales',
      'Limita el tiempo de juego',
      'Nunca compartas datos personales',
    ],
    color: 'text-purple-400',
    borderColor: 'hover:border-purple-400/50',
  },
];

export function RisksSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [selectedRisk, setSelectedRisk] = useState<RiskCard | null>(null);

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

  return (
    <section
      id="riesgos"
      ref={sectionRef}
      className="relative py-24 md:py-32 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background/95 to-background" />
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-red-500/30 to-transparent" />
      
      {/* Glow Effects */}
      <div className="glow-sphere w-96 h-96 bg-red-500/10 top-1/4 -right-48" />
      <div className="glow-sphere w-80 h-80 bg-orange-500/10 bottom-1/4 -left-40" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6">
            <AlertTriangle className="w-4 h-4 text-red-400" />
            <span className="text-sm text-white/80">Protégete y Protege a Otros</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6">
            <span className="text-white">Riesgos en el</span>{' '}
            <span className="text-gradient">Entorno Digital</span>
          </h2>
          <p className="text-lg text-white/60 max-w-2xl mx-auto">
            Conoce las amenazas más comunes y aprende a identificarlas para protegerte
          </p>
        </div>

        {/* Golden Rule Banner */}
        <div
          className={`mb-12 transition-all duration-700 delay-100 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="relative glass-strong rounded-2xl p-6 sm:p-8 border border-neon-emerald/30 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-neon-emerald/10 via-neon-blue/10 to-neon-violet/10" />
            <div className="relative z-10 flex flex-col sm:flex-row items-center gap-4 sm:gap-6">
              <div className="w-14 h-14 rounded-xl bg-neon-emerald/20 flex items-center justify-center flex-shrink-0 neon-border-emerald">
                <Shield className="w-7 h-7 text-neon-emerald" />
              </div>
              <div className="text-center sm:text-left">
                <h3 className="text-lg sm:text-xl font-bold text-white mb-1">
                  La Regla de Oro
                </h3>
                <p className="text-white/70">
                  Ante cualquier riesgo digital, recuerda:{' '}
                  <span className="text-neon-emerald font-bold">BLOQUEAR</span>,{' '}
                  <span className="text-neon-blue font-bold">REPORTAR</span> y{' '}
                  <span className="text-neon-violet font-bold">HABLAR</span>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Risk Cards Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {risks.map((risk, index) => {
            const Icon = risk.icon;
            return (
              <button
                key={risk.id}
                onClick={() => setSelectedRisk(risk)}
                className={`group relative text-left transition-all duration-700 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: `${150 + index * 100}ms` }}
              >
                <div className={`absolute inset-0 bg-gradient-to-br from-white/5 to-white/0 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                <div className={`relative h-full glass rounded-2xl p-6 border border-white/10 ${risk.borderColor} transition-all duration-500 hover-lift cursor-pointer`}>
                  {/* Icon */}
                  <div className={`w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className={`w-6 h-6 ${risk.color}`} />
                  </div>

                  {/* Content */}
                  <h3 className="text-lg font-bold text-white mb-2 group-hover:text-white transition-colors">
                    {risk.title}
                  </h3>
                  <p className="text-sm text-white/60 mb-4 line-clamp-2">
                    {risk.shortDesc}
                  </p>

                  {/* Hover Indicator */}
                  <div className="flex items-center gap-2 text-sm text-white/40 group-hover:text-white/70 transition-colors">
                    <span>Ver más información</span>
                    <span className="group-hover:translate-x-1 transition-transform">→</span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Warning Note */}
        <div
          className={`mt-12 text-center transition-all duration-700 delay-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <p className="text-white/50 text-sm">
            <AlertTriangle className="w-4 h-4 inline mr-2" />
            Si experimentas alguna de estas situaciones, no dudes en pedir ayuda a un adulto de confianza
          </p>
        </div>
      </div>

      {/* Risk Detail Dialog */}
      <Dialog open={!!selectedRisk} onOpenChange={() => setSelectedRisk(null)}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto bg-background/95 backdrop-blur-xl border border-white/20">
          {selectedRisk && (
            <>
              <DialogHeader>
                <div className="flex items-center gap-4 mb-4">
                  <div className={`w-14 h-14 rounded-xl bg-white/5 flex items-center justify-center`}>
                    <selectedRisk.icon className={`w-7 h-7 ${selectedRisk.color}`} />
                  </div>
                  <div>
                    <DialogTitle className="text-2xl font-bold text-white">
                      {selectedRisk.title}
                    </DialogTitle>
                    <DialogDescription className="text-white/60">
                      {selectedRisk.shortDesc}
                    </DialogDescription>
                  </div>
                </div>
              </DialogHeader>

              <div className="space-y-6 mt-4">
                {/* Description */}
                <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                  <p className="text-white/80 leading-relaxed">
                    {selectedRisk.fullDesc}
                  </p>
                </div>

                {/* Examples */}
                <div>
                  <h4 className="text-sm font-semibold text-white/80 mb-3 flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 text-yellow-400" />
                    Ejemplos Comunes
                  </h4>
                  <ul className="grid gap-2">
                    {selectedRisk.examples.map((example, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-white/60">
                        <span className="w-1.5 h-1.5 rounded-full bg-yellow-400 mt-2 flex-shrink-0" />
                        {example}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Consequences */}
                <div>
                  <h4 className="text-sm font-semibold text-white/80 mb-3 flex items-center gap-2">
                    <X className="w-4 h-4 text-red-400" />
                    Consecuencias
                  </h4>
                  <ul className="grid gap-2">
                    {selectedRisk.consequences.map((consequence, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-white/60">
                        <span className="w-1.5 h-1.5 rounded-full bg-red-400 mt-2 flex-shrink-0" />
                        {consequence}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Prevention */}
                <div className="p-4 rounded-xl bg-neon-emerald/10 border border-neon-emerald/30">
                  <h4 className="text-sm font-semibold text-neon-emerald mb-3 flex items-center gap-2">
                    <Shield className="w-4 h-4" />
                    Cómo Prevenirlo
                  </h4>
                  <ul className="grid gap-2">
                    {selectedRisk.prevention.map((tip, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-white/70">
                        <span className="w-1.5 h-1.5 rounded-full bg-neon-emerald mt-2 flex-shrink-0" />
                        {tip}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
