import { useState, useEffect } from 'react';
import { Menu, X, Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';

const navLinks = [
  { href: '#identidad', label: 'Identidad' },
  { href: '#riesgos', label: 'Riesgos' },
  { href: '#ia', label: 'IA & AMI' },
  { href: '#practica', label: 'Zona Práctica' },
  { href: '#recursos', label: 'Recursos' },
];

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? 'backdrop-blur-xl bg-background/80 border-b border-white/10'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <a
            href="#"
            className="flex items-center gap-2 group"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          >
            <div className="relative">
              <Shield className="w-8 h-8 text-neon-blue transition-transform duration-300 group-hover:scale-110" />
              <div className="absolute inset-0 bg-neon-blue/30 blur-xl rounded-full" />
            </div>
            <span className="font-bold text-lg hidden sm:block">
              <span className="text-white">Ciudadanía</span>
              <span className="text-neon-blue">Digital</span>
            </span>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => scrollToSection(link.href)}
                className="px-4 py-2 text-sm font-medium text-white/70 hover:text-white transition-colors duration-300 rounded-lg hover:bg-white/5"
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden md:block">
            <Button
              onClick={() => scrollToSection('#practica')}
              className="bg-gradient-to-r from-neon-blue/20 to-neon-violet/20 hover:from-neon-blue/30 hover:to-neon-violet/30 text-white border border-neon-blue/50 hover:border-neon-blue transition-all duration-300 neon-glow-blue"
            >
              Comenzar
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 text-white/70 hover:text-white transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label={isMobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden transition-all duration-300 overflow-hidden ${
          isMobileMenuOpen ? 'max-h-64 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="px-4 py-4 space-y-2 backdrop-blur-xl bg-background/90 border-b border-white/10">
          {navLinks.map((link) => (
            <button
              key={link.href}
              onClick={() => scrollToSection(link.href)}
              className="block w-full text-left px-4 py-3 text-white/70 hover:text-white hover:bg-white/5 rounded-lg transition-all duration-300"
            >
              {link.label}
            </button>
          ))}
          <Button
            onClick={() => scrollToSection('#practica')}
            className="w-full mt-2 bg-gradient-to-r from-neon-blue/20 to-neon-violet/20 text-white border border-neon-blue/50"
          >
            Comenzar
          </Button>
        </div>
      </div>
    </nav>
  );
}
