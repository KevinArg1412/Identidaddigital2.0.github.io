import { useEffect, useRef } from 'react';
import { ArrowDown, Sparkles, Shield, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function HeroSection() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Particle system
    const particles: Array<{
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      opacity: number;
      color: string;
    }> = [];

    const colors = ['#06b6d4', '#8b5cf6', '#10b981'];

    for (let i = 0; i < 80; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        size: Math.random() * 2 + 1,
        opacity: Math.random() * 0.5 + 0.2,
        color: colors[Math.floor(Math.random() * colors.length)],
      });
    }

    let animationId: number;
    let frameCount = 0;

    const animate = () => {
      frameCount++;
      // Render every 2nd frame for performance (30fps)
      if (frameCount % 2 === 0) {
        ctx.fillStyle = 'rgba(5, 10, 20, 0.1)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        particles.forEach((particle, i) => {
          particle.x += particle.vx;
          particle.y += particle.vy;

          if (particle.x < 0 || particle.x > canvas.width) particle.vx *= -1;
          if (particle.y < 0 || particle.y > canvas.height) particle.vy *= -1;

          ctx.beginPath();
          ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
          ctx.fillStyle = particle.color;
          ctx.globalAlpha = particle.opacity;
          ctx.fill();

          // Draw connections (only check every 5th particle for performance)
          if (i % 5 === 0) {
            particles.slice(i + 1).forEach((other, j) => {
              if (j % 3 !== 0) return;
              const dx = particle.x - other.x;
              const dy = particle.y - other.y;
              const distance = Math.sqrt(dx * dx + dy * dy);

              if (distance < 100) {
                ctx.beginPath();
                ctx.moveTo(particle.x, particle.y);
                ctx.lineTo(other.x, other.y);
                ctx.strokeStyle = particle.color;
                ctx.globalAlpha = (1 - distance / 100) * 0.2;
                ctx.stroke();
              }
            });
          }
        });
        ctx.globalAlpha = 1;
      }

      animationId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationId);
    };
  }, []);

  const scrollToContent = () => {
    document.querySelector('#identidad')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Canvas Background */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full"
        style={{ background: 'linear-gradient(135deg, #050a14 0%, #0a1020 50%, #050a14 100%)' }}
      />

      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 grid-pattern opacity-50" />

      {/* Glow Spheres */}
      <div className="glow-sphere w-96 h-96 bg-neon-blue/30 -top-48 -left-48" />
      <div className="glow-sphere w-80 h-80 bg-neon-violet/30 top-1/3 -right-40" />
      <div className="glow-sphere w-64 h-64 bg-neon-emerald/20 bottom-20 left-1/4" />

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8 animate-fade-in">
          <Sparkles className="w-4 h-4 text-neon-blue" />
          <span className="text-sm text-white/80">Recurso Educativo 2026</span>
        </div>

        {/* Main Title */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6 animate-fade-in-up">
          <span className="text-white">Navegando el</span>
          <br />
          <span className="text-gradient">Mundo Digital</span>
        </h1>

        {/* Subtitle */}
        <p className="text-lg sm:text-xl md:text-2xl text-white/70 max-w-3xl mx-auto mb-4 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
          Ciudadanía Digital Consciente: Construye tu identidad, protege tu huella y 
          <span className="text-neon-emerald"> navega seguro</span> en el entorno digital
        </p>

        {/* Target Audience */}
        <div className="flex items-center justify-center gap-2 text-white/50 mb-10 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          <Users className="w-4 h-4" />
          <span className="text-sm">Diseñado para adolescentes 14-15 años</span>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
          <Button
            size="lg"
            onClick={scrollToContent}
            className="bg-gradient-to-r from-neon-blue to-neon-violet hover:opacity-90 text-white font-semibold px-8 py-6 text-lg rounded-xl transition-all duration-300 neon-glow-blue group"
          >
            <Shield className="w-5 h-5 mr-2" />
            Empezar Aprendizaje
          </Button>
          <Button
            size="lg"
            variant="outline"
            onClick={() => document.querySelector('#practica')?.scrollIntoView({ behavior: 'smooth' })}
            className="border-white/20 text-white hover:bg-white/10 px-8 py-6 text-lg rounded-xl transition-all duration-300"
          >
            Ir a Zona Práctica
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 sm:gap-8 mt-16 max-w-2xl mx-auto animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
          {[
            { value: '5', label: 'Riesgos Digitales' },
            { value: '3', label: 'Pilares AMI' },
            { value: '2', label: 'Actividades' },
          ].map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-gradient mb-1">
                {stat.value}
              </div>
              <div className="text-xs sm:text-sm text-white/50">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll Indicator */}
      <button
        onClick={scrollToContent}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/50 hover:text-white transition-colors animate-bounce"
        aria-label="Desplazar hacia abajo"
      >
        <ArrowDown className="w-6 h-6" />
      </button>
    </section>
  );
}
