import { useEffect, useRef, useState } from 'react';
import { MessageCircle, X } from 'lucide-react';

export function ElevenLabsAgent() {
  const [isOpen, setIsOpen] = useState(false);
  const widgetContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Custom styles for the ElevenLabs widget
    const style = document.createElement('style');
    style.textContent = `
      elevenlabs-convai {
        --elevenlabs-primary-color: hsl(190 100% 50%);
        --elevenlabs-bg-color: rgba(5, 10, 20, 0.95);
        --elevenlabs-text-color: #ffffff;
        --elevenlabs-border-radius: 16px;
        --elevenlabs-border-color: rgba(6, 182, 212, 0.3);
      }
      
      elevenlabs-convai::part(widget-button) {
        background: linear-gradient(135deg, hsl(190 100% 50%), hsl(260 100% 60%)) !important;
        box-shadow: 0 0 20px hsl(190 100% 50% / 0.5),
                    0 0 40px hsl(190 100% 50% / 0.3) !important;
        border: none !important;
        width: 60px !important;
        height: 60px !important;
      }
      
      elevenlabs-convai::part(widget-container) {
        backdrop-filter: blur(20px) !important;
        background: rgba(5, 10, 20, 0.95) !important;
        border: 1px solid rgba(6, 182, 212, 0.3) !important;
        border-radius: 20px !important;
        box-shadow: 0 0 40px rgba(0, 0, 0, 0.5),
                    0 0 60px hsl(190 100% 50% / 0.1) !important;
      }
      
      elevenlabs-convai::part(chat-container) {
        background: transparent !important;
      }
      
      elevenlabs-convai::part(message-bubble-user) {
        background: linear-gradient(135deg, hsl(190 100% 50% / 0.3), hsl(260 100% 60% / 0.3)) !important;
        border: 1px solid hsl(190 100% 50% / 0.3) !important;
      }
      
      elevenlabs-convai::part(message-bubble-agent) {
        background: rgba(255, 255, 255, 0.05) !important;
        border: 1px solid rgba(255, 255, 255, 0.1) !important;
      }
      
      elevenlabs-convai::part(input-field) {
        background: rgba(255, 255, 255, 0.05) !important;
        border: 1px solid rgba(255, 255, 255, 0.1) !important;
        color: white !important;
      }
      
      elevenlabs-convai::part(send-button) {
        background: linear-gradient(135deg, hsl(190 100% 50%), hsl(260 100% 60%)) !important;
      }
    `;
    document.head.appendChild(style);

    return () => {
      document.head.removeChild(style);
    };
  }, []);

  useEffect(() => {
    // Create the ElevenLabs widget when opened
    if (isOpen && widgetContainerRef.current) {
      const container = widgetContainerRef.current;
      container.innerHTML = '';
      
      const widget = document.createElement('elevenlabs-convai');
      widget.setAttribute('agent-id', 'agent_9901kh54twbmefzrbbrxqz6g63kn');
      widget.style.borderRadius = '12px';
      widget.style.overflow = 'hidden';
      
      container.appendChild(widget);
    }
  }, [isOpen]);

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Custom Toggle Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="w-16 h-16 rounded-full bg-gradient-to-r from-neon-blue to-neon-violet flex items-center justify-center shadow-lg neon-glow-blue hover:scale-110 transition-transform duration-300 group"
          aria-label="Abrir asistente virtual"
        >
          <MessageCircle className="w-7 h-7 text-white group-hover:animate-pulse" />
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-neon-emerald rounded-full animate-pulse" />
        </button>
      )}

      {/* Widget Container */}
      {isOpen && (
        <div 
          className="relative animate-scale-in"
        >
          {/* Close Button */}
          <button
            onClick={() => setIsOpen(false)}
            className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-red-500/20 border border-red-500/50 flex items-center justify-center text-red-400 hover:bg-red-500/30 transition-colors z-10"
            aria-label="Cerrar asistente"
          >
            <X className="w-4 h-4" />
          </button>

          {/* ElevenLabs Agent Container */}
          <div 
            ref={widgetContainerRef}
            className="glass-strong rounded-2xl p-1 border border-neon-blue/30 neon-glow-blue"
            style={{ minWidth: '350px', minHeight: '500px' }}
          />

          {/* Helper Text */}
          <div className="absolute -bottom-8 left-0 right-0 text-center">
            <span className="text-xs text-white/50 bg-background/80 px-3 py-1 rounded-full">
              Asistente de Ciudadanía Digital
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
