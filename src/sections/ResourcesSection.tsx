import { useEffect, useRef, useState } from 'react';
import { 
  Headphones, 
  BookOpen, 
  Play, 
  Pause, 
  Volume2, 
  ExternalLink,
  MonitorPlay,
  FileText
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';

export function ResourcesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  
  // Audio player state
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.8);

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

  // Audio player handlers
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const updateTime = () => setCurrentTime(audio.currentTime);
    const updateDuration = () => setDuration(audio.duration);
    const handleEnded = () => setIsPlaying(false);

    audio.addEventListener('timeupdate', updateTime);
    audio.addEventListener('loadedmetadata', updateDuration);
    audio.addEventListener('ended', handleEnded);

    return () => {
      audio.removeEventListener('timeupdate', updateTime);
      audio.removeEventListener('loadedmetadata', updateDuration);
      audio.removeEventListener('ended', handleEnded);
    };
  }, []);

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
    } else {
      audio.play();
    }
    setIsPlaying(!isPlaying);
  };

  const handleSeek = (value: number[]) => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.currentTime = value[0];
    setCurrentTime(value[0]);
  };

  const handleVolumeChange = (value: number[]) => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = value[0];
    setVolume(value[0]);
  };

  const formatTime = (time: number) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  return (
    <section
      id="recursos"
      ref={sectionRef}
      className="relative py-24 md:py-32 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background to-background" />
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-neon-blue/30 to-transparent" />
      
      {/* Glow Effects */}
      <div className="glow-sphere w-96 h-96 bg-neon-violet/15 top-1/4 -left-48" />
      <div className="glow-sphere w-80 h-80 bg-neon-emerald/15 bottom-1/4 -right-40" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6">
            <BookOpen className="w-4 h-4 text-neon-blue" />
            <span className="text-sm text-white/80">Materiales Complementarios</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6">
            <span className="text-white">Recursos</span>{' '}
            <span className="text-gradient">Educativos</span>
          </h2>
          <p className="text-lg text-white/60 max-w-2xl mx-auto">
            Explora contenido multimedia para profundizar en tu aprendizaje sobre ciudadanía digital
          </p>
        </div>

        {/* Resources Grid */}
        <div className="grid lg:grid-cols-3 gap-8">
          
          {/* Audio Player Card */}
          <div
            className={`transition-all duration-700 delay-100 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <div className="glass rounded-2xl p-6 border border-white/10 h-full hover:border-neon-blue/50 transition-all duration-500">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-neon-blue/20 flex items-center justify-center neon-border-blue">
                  <Headphones className="w-6 h-6 text-neon-blue" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">Podcast Educativo</h3>
                  <p className="text-sm text-white/60">IA en el Aula</p>
                </div>
              </div>

              {/* Audio Player */}
              <div className="bg-white/5 rounded-xl p-4 border border-white/10">
                <audio ref={audioRef} src="/ia-en-el-aula.mp3" preload="metadata" />
                
                {/* Progress Bar */}
                <div className="mb-4">
                  <Slider
                    value={[currentTime]}
                    max={duration || 100}
                    step={1}
                    onValueChange={handleSeek}
                    className="cursor-pointer"
                  />
                  <div className="flex justify-between text-xs text-white/50 mt-2">
                    <span>{formatTime(currentTime)}</span>
                    <span>{formatTime(duration)}</span>
                  </div>
                </div>

                {/* Controls */}
                <div className="flex items-center justify-between">
                  <Button
                    onClick={togglePlay}
                    size="icon"
                    className="w-12 h-12 rounded-full bg-gradient-to-r from-neon-blue to-neon-violet hover:opacity-90 neon-glow-blue"
                  >
                    {isPlaying ? (
                      <Pause className="w-5 h-5" />
                    ) : (
                      <Play className="w-5 h-5 ml-0.5" />
                    )}
                  </Button>

                  {/* Volume Control */}
                  <div className="flex items-center gap-2 flex-1 ml-4">
                    <Volume2 className="w-4 h-4 text-white/50" />
                    <Slider
                      value={[volume]}
                      max={1}
                      step={0.1}
                      onValueChange={handleVolumeChange}
                      className="w-24"
                    />
                  </div>
                </div>
              </div>

              <div className="mt-4 p-3 rounded-lg bg-neon-blue/10 border border-neon-blue/20">
                <p className="text-sm text-white/70">
                  <span className="text-neon-blue font-medium">Tema:</span> Exploración de cómo la inteligencia artificial 
                  está transformando la educación y las aulas del futuro.
                </p>
              </div>
            </div>
          </div>

          {/* Canva Embed Card */}
          <div
            className={`transition-all duration-700 delay-200 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <div className="glass rounded-2xl p-6 border border-white/10 h-full hover:border-neon-violet/50 transition-all duration-500">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-neon-violet/20 flex items-center justify-center neon-border-violet">
                  <FileText className="w-6 h-6 text-neon-violet" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">Material Visual</h3>
                  <p className="text-sm text-white/60">Presentación Interactiva</p>
                </div>
              </div>

              {/* Canva Embed */}
              <div className="relative rounded-xl overflow-hidden border border-white/10 bg-white/5" style={{ paddingBottom: '75%' }}>
                <iframe
                  loading="lazy"
                  style={{ border: 'none', position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}
                  src="https://www.canva.com/design/DAHA4mWUwIo/jEh-fykZh43W8PQ0CG1SzA/view?embed"
                  allowFullScreen
                  allow="fullscreen"
                  title="Presentación Canva - Ciudadanía Digital"
                />
              </div>

              <a
                href="https://compendiogrupo2.my.canva.site/"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 flex items-center justify-center gap-2 w-full py-3 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 hover:border-neon-violet/50 transition-all duration-300 text-sm text-white/70 hover:text-white"
              >
                <ExternalLink className="w-4 h-4" />
                Ver en Canva
              </a>
            </div>
          </div>

          {/* YouTube Video Card */}
          <div
            className={`transition-all duration-700 delay-300 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <div className="glass rounded-2xl p-6 border border-white/10 h-full hover:border-neon-emerald/50 transition-all duration-500">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-neon-emerald/20 flex items-center justify-center neon-border-emerald">
                  <MonitorPlay className="w-6 h-6 text-neon-emerald" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">Video Educativo</h3>
                  <p className="text-sm text-white/60">YouTube</p>
                </div>
              </div>

              {/* YouTube Embed */}
              <div className="relative rounded-xl overflow-hidden border border-white/10 bg-white/5" style={{ paddingBottom: '56.25%' }}>
                <iframe
                  className="absolute inset-0 w-full h-full"
                  src="https://www.youtube.com/embed/nC3z5oo3Icw"
                  title="Video Educativo - Ciudadanía Digital"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              </div>

              <div className="mt-4 p-3 rounded-lg bg-neon-emerald/10 border border-neon-emerald/20">
                <p className="text-sm text-white/70">
                  <span className="text-neon-emerald font-medium">Contenido:</span> Video complementario 
                  sobre identidad digital y seguridad en línea.
                </p>
              </div>
            </div>
          </div>

        </div>

        {/* Additional Info */}
        <div
          className={`mt-12 transition-all duration-700 delay-400 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="glass-strong rounded-2xl p-6 sm:p-8 border border-white/20">
            <div className="flex flex-col md:flex-row items-center gap-6">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-neon-blue/30 to-neon-violet/30 flex items-center justify-center flex-shrink-0 neon-border-blue">
                <BookOpen className="w-8 h-8 text-neon-blue" />
              </div>
              <div className="text-center md:text-left">
                <h3 className="text-xl font-bold text-white mb-2">
                  ¿Cómo usar estos recursos?
                </h3>
                <p className="text-white/70">
                  Estos materiales complementan tu aprendizaje. Te recomendamos escuchar el podcast mientras 
                  revisas la presentación visual, y luego ver el video para reforzar los conceptos. 
                  <span className="text-neon-emerald"> ¡Aprende a tu propio ritmo!</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
