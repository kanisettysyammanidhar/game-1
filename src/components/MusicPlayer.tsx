import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, FastForward, Rewind, VolumeX, Radio } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface Track {
  id: number;
  title: string;
  artist: string;
  url: string;
}

const TRACKS: Track[] = [
  {
    id: 1,
    title: "NEON_HORIZON.EXE",
    artist: "SYNTH_AI_01",
    url: "https://cdn.pixabay.com/audio/2022/03/15/audio_78383a8821.mp3",
  },
  {
    id: 2,
    title: "CYBER_PULSE.SYS",
    artist: "DREAMER_CORE",
    url: "https://cdn.pixabay.com/audio/2022/01/18/audio_803e73238b.mp3",
  },
  {
    id: 3,
    title: "MIDNIGHT_GRID.DAT",
    artist: "RETRO_UNIT",
    url: "https://cdn.pixabay.com/audio/2022/02/22/audio_d0c6ff1101.mp3",
  },
];

export const MusicPlayer: React.FC = () => {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  
  const currentTrack = TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(() => setIsPlaying(false));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrackIndex]);

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const current = audioRef.current.currentTime;
      const duration = audioRef.current.duration;
      if (duration) setProgress((current / duration) * 100);
    }
  };

  const handleNext = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    setIsPlaying(true);
  };

  const handlePrev = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setIsPlaying(true);
  };

  return (
    <div className="w-full font-pixel border-4 border-cyan-500 bg-black p-4 shadow-[0_0_20px_#00ffff] relative overflow-hidden">
      <audio
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleNext}
      />
      
      {/* Background Static */}
      <div className="absolute inset-0 static-bg pointer-events-none opacity-10" />

      <div className="flex items-center gap-4 mb-4 relative z-10">
        <div className="w-16 h-16 border-2 border-magenta-500 bg-black flex items-center justify-center animate-glitch">
          <Radio className="text-magenta-500 w-8 h-8" />
        </div>
        <div className="flex-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentTrack.id}
              initial={{ x: -10, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: 10, opacity: 0 }}
            >
              <h3 className="text-lg font-bold text-cyan-400 truncate glitch-text" data-text={currentTrack.title}>
                {currentTrack.title}
              </h3>
              <p className="text-magenta-500 text-xs font-mono">{currentTrack.artist}</p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="mb-4 h-4 border-2 border-cyan-900 bg-black relative overflow-hidden">
        <motion.div 
          className="h-full bg-cyan-400 shadow-[0_0_10px_#00ffff]"
          animate={{ width: `${progress}%` }}
          transition={{ type: "spring", bounce: 0, duration: 0.5 }}
        />
        <div className="absolute inset-0 flex items-center justify-center text-[10px] text-white/50 mix-blend-difference">
          {Math.floor(progress)}%_SYNCED
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-around relative z-10">
        <button onClick={handlePrev} className="p-2 text-cyan-400 hover:text-magenta-500 transition-colors">
          <Rewind size={24} fill="currentColor" />
        </button>
        
        <button 
          onClick={() => setIsPlaying(!isPlaying)}
          className="p-4 border-4 border-magenta-500 text-magenta-500 hover:bg-magenta-500 hover:text-black transition-all shadow-[0_0_10px_#ff00ff]"
        >
          {isPlaying ? <Pause size={28} fill="currentColor" /> : <Play size={28} fill="currentColor" />}
        </button>

        <button onClick={handleNext} className="p-2 text-cyan-400 hover:text-magenta-500 transition-colors">
          <FastForward size={24} fill="currentColor" />
        </button>
      </div>

      <div className="mt-4 flex justify-between text-[10px] text-cyan-900 font-bold uppercase tracking-tighter">
        <div className="flex items-center gap-1">
          <VolumeX size={12} />
          <span>AUDIO_LINK_ESTABLISHED</span>
        </div>
        <span>V.2.0.4_BETA</span>
      </div>
    </div>
  );
};
