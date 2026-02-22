import { Shield, Heart, ExternalLink, Mail } from 'lucide-react';

const resources = [
  { name: 'Pantallas Amigas', url: 'https://www.pantallasamigas.net' },
  { name: 'Internet Segura', url: 'https://www.internetsaferday.org' },
  { name: 'Common Sense Media', url: 'https://www.commonsensemedia.org' },
];

const emergencyContacts = [
  { name: 'Línea de Emergencia', number: '911' },
];

export function Footer() {
  return (
    <footer className="relative py-16 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background to-transparent" />
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Shield className="w-8 h-8 text-neon-blue" />
              <span className="font-bold text-xl">
                <span className="text-white">Ciudadanía</span>
                <span className="text-neon-blue">Digital</span>
              </span>
            </div>
            <p className="text-white/60 text-sm leading-relaxed mb-4">
              Recurso educativo diseñado para empoderar a adolescentes con conocimientos 
              sobre identidad digital, seguridad online y alfabetización mediática.
            </p>
            <p className="text-white/40 text-xs">
              Versión 2026 • Contenido actualizado regularmente
            </p>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-semibold text-white mb-4 flex items-center gap-2">
              <ExternalLink className="w-4 h-4 text-neon-violet" />
              Recursos Útiles
            </h4>
            <ul className="space-y-2">
              {resources.map((resource) => (
                <li key={resource.name}>
                  <a
                    href={resource.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-white/60 hover:text-neon-violet transition-colors flex items-center gap-1 group"
                  >
                    {resource.name}
                    <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Emergency */}
          <div>
            <h4 className="font-semibold text-white mb-4 flex items-center gap-2">
              <Mail className="w-4 h-4 text-neon-emerald" />
              Contactos de Emergencia
            </h4>
            <ul className="space-y-2">
              {emergencyContacts.map((contact) => (
                <li key={contact.name} className="flex justify-between items-center">
                  <span className="text-sm text-white/60">{contact.name}</span>
                  <span className="text-sm font-mono text-neon-emerald">{contact.number}</span>
                </li>
              ))}
            </ul>
            <p className="text-xs text-white/40 mt-4">
              Si experimentas ciberacoso o cualquier situación de riesgo, 
              no dudes en pedir ayuda a un adulto de confianza o contactar 
              las autoridades correspondientes.
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-white/40 text-center sm:text-left">
              © 2026 Ciudadanía Digital Consciente. Todos los derechos reservados.
            </p>
            <p className="text-sm text-white/40 flex items-center gap-1">
              Hecho con <Heart className="w-4 h-4 text-red-400 fill-red-400" /> para la educación digital
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
