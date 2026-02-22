import { useEffect, useRef, useState } from 'react';
import { User, Footprints, Brain, Lock, RefreshCw, Database } from 'lucide-react';

export function IdentitySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="identidad"
      ref={sectionRef}
      className="relative py-24 md:py-32 overflow-hidden"
    >
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background to-background" />
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-neon-blue/30 to-transparent" />
      
      {/* Glow Effects */}
      <div className="glow-sphere w-96 h-96 bg-neon-violet/20 top-1/2 -left-48 -translate-y-1/2" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6">
            <Brain className="w-4 h-4 text-neon-violet" />
            <span className="text-sm text-white/80">Comprendiendo tu Presencia Digital</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6">
            <span className="text-white">Identidad y</span>{' '}
            <span className="text-gradient">Huella Digital</span>
          </h2>
          <p className="text-lg text-white/60 max-w-2xl mx-auto">
            Descubre cómo te construyes en el mundo virtual y qué rastro dejas detrás
          </p>
        </div>

        {/* Two Column Comparison */}
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {/* Yo Digital Card */}
          <div
            className={`group relative transition-all duration-700 delay-100 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'
            }`}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-neon-blue/20 to-neon-violet/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="relative h-full glass rounded-2xl p-6 sm:p-8 border border-white/10 hover:border-neon-blue/50 transition-all duration-500 hover-lift">
              {/* Icon Header */}
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-neon-blue/30 to-neon-violet/30 flex items-center justify-center neon-border-blue">
                  <User className="w-7 h-7 text-neon-blue" />
                </div>
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold text-white">Yo Digital</h3>
                  <p className="text-sm text-neon-blue">Proceso Dinámico y Mutable</p>
                </div>
              </div>

              {/* Content */}
              <div className="space-y-4">
                <p className="text-white/70 leading-relaxed">
                  Tu <span className="text-neon-blue font-semibold">identidad digital</span> es la versión 
                  de ti mismo que construyes y presentas en el mundo virtual. Es un proceso 
                  <span className="text-white font-medium"> dinámico, consciente y evolutivo</span>.
                </p>

                <div className="bg-white/5 rounded-xl p-4 border border-white/10">
                  <h4 className="text-sm font-semibold text-white/80 mb-3 flex items-center gap-2">
                    <RefreshCw className="w-4 h-4 text-neon-blue" />
                    Características Clave
                  </h4>
                  <ul className="space-y-2">
                    {[
                      'La eliges y construyes conscientemente',
                      'Puede cambiar y evolucionar con el tiempo',
                      'Refleja cómo quieres ser percibido/a',
                      'Incluye tus intereses, valores y estilo',
                    ].map((item, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-white/60">
                        <span className="w-1.5 h-1.5 rounded-full bg-neon-blue mt-2 flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-4 rounded-xl bg-neon-blue/10 border border-neon-blue/30">
                  <p className="text-sm text-white/80 italic">
                    "Eres el arquitecto de tu presencia digital. Cada publicación, foto y 
                    comentario contribuye a cómo otros te perciben en línea."
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Huella Digital Card */}
          <div
            className={`group relative transition-all duration-700 delay-200 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'
            }`}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-neon-emerald/20 to-neon-blue/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="relative h-full glass rounded-2xl p-6 sm:p-8 border border-white/10 hover:border-neon-emerald/50 transition-all duration-500 hover-lift">
              {/* Icon Header */}
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-neon-emerald/30 to-neon-blue/30 flex items-center justify-center neon-border-emerald">
                  <Footprints className="w-7 h-7 text-neon-emerald" />
                </div>
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold text-white">Huella Digital</h3>
                  <p className="text-sm text-neon-emerald">Rastro Técnico Permanente</p>
                </div>
              </div>

              {/* Content */}
              <div className="space-y-4">
                <p className="text-white/70 leading-relaxed">
                  Tu <span className="text-neon-emerald font-semibold">huella digital</span> es el 
                  rastro técnico que dejas al navegar por internet. Es 
                  <span className="text-white font-medium"> automática, permanente e indeleble</span>.
                </p>

                <div className="bg-white/5 rounded-xl p-4 border border-white/10">
                  <h4 className="text-sm font-semibold text-white/80 mb-3 flex items-center gap-2">
                    <Database className="w-4 h-4 text-neon-emerald" />
                    ¿Qué incluye?
                  </h4>
                  <ul className="space-y-2">
                    {[
                      'Historial de navegación y búsquedas',
                      'Cookies y datos de seguimiento',
                      'Metadatos de fotos y archivos',
                      'Información de dispositivos y ubicación',
                    ].map((item, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-white/60">
                        <span className="w-1.5 h-1.5 rounded-full bg-neon-emerald mt-2 flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-4 rounded-xl bg-neon-emerald/10 border border-neon-emerald/30">
                  <p className="text-sm text-white/80 italic">
                    "Incluso cuando borras algo, puede persistir en servidores, capturas de 
                    pantalla o archivos de otros usuarios."
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Identidad Híbrida Banner */}
        <div
          className={`mt-12 transition-all duration-700 delay-300 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="relative glass-strong rounded-2xl p-6 sm:p-8 border border-white/20 overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-neon-violet/20 to-neon-blue/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
            
            <div className="relative z-10 flex flex-col md:flex-row items-center gap-6">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-neon-violet/30 to-neon-blue/30 flex items-center justify-center flex-shrink-0 neon-border-violet">
                <Lock className="w-8 h-8 text-neon-violet" />
              </div>
              <div className="text-center md:text-left">
                <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">
                  Identidad <span className="text-gradient">Híbrida</span>
                </h3>
                <p className="text-white/70 max-w-2xl">
                  La <span className="text-neon-violet font-semibold">unión de lo virtual y físico</span> define 
                  quiénes somos hoy. Tu identidad online y offline están interconectadas: lo que haces en 
                  internet puede afectar tu vida real y viceversa. Mantener el equilibrio entre ambas 
                  dimensiones es clave para una ciudadanía digital saludable.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
