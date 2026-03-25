import { useState } from 'react';
import { SnakeGame } from './components/SnakeGame';
import { MusicPlayer } from './components/MusicPlayer';
import { Terminal, ShieldAlert, Cpu, Database, Zap } from 'lucide-react';
import { motion } from 'motion/react';

export default function App() {
  const [score, setScore] = useState(0);

  return (
    <div className="min-h-screen bg-black text-white font-pixel selection:bg-magenta-500/50 overflow-hidden relative crt-flicker">
      {/* Scanline Overlay */}
      <div className="scanline-overlay" />
      
      {/* Background Static */}
      <div className="absolute inset-0 static-bg pointer-events-none opacity-5" />

      <main className="relative z-10 max-w-7xl mx-auto px-4 py-8 min-h-screen flex flex-col gap-8">
        {/* Top Header Bar */}
        <header className="border-b-4 border-cyan-500 pb-4 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="p-2 bg-magenta-500 text-black animate-glitch">
              <Terminal size={32} />
            </div>
            <div>
              <h1 className="text-4xl font-black tracking-tighter uppercase glitch-text" data-text="NEON_COMMAND_v2.0">
                NEON_COMMAND_v2.0
              </h1>
              <div className="flex items-center gap-2 text-cyan-400 text-xs font-mono">
                <Zap size={12} className="animate-pulse" />
                <span>CONNECTION_STABLE // ENCRYPTED_LINK_ACTIVE</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <div className="border-2 border-magenta-500 p-4 bg-black/80 flex flex-col items-center min-w-[160px]">
              <span className="text-[10px] text-magenta-500 uppercase tracking-widest mb-1 font-mono">DATA_HARVESTED</span>
              <span className="text-5xl font-black text-white animate-glitch tracking-widest">
                {score.toString().padStart(4, '0')}
              </span>
            </div>
          </div>
        </header>

        {/* Main Interface Grid */}
        <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column - System Logs */}
          <div className="lg:col-span-3 space-y-6">
            <div className="border-2 border-cyan-500 bg-black/40 p-4">
              <h2 className="text-sm font-bold text-cyan-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                <ShieldAlert size={14} />
                SYSTEM_LOGS
              </h2>
              <div className="space-y-2 font-mono text-[10px] text-cyan-900 leading-tight">
                <p className="text-cyan-400">[OK] KERNEL_LOADED</p>
                <p className="text-cyan-400">[OK] AUDIO_DRIVERS_READY</p>
                <p className="text-magenta-500 animate-pulse">[WARN] BUFFER_OVERFLOW_DETECTED</p>
                <p className="text-cyan-400">[OK] SNAKE_CORE_INITIALIZED</p>
                <p className="text-white/20">...waiting for user input</p>
                <p className="text-white/20">...scanning for neon orbs</p>
                <p className="text-white/20">...optimizing glitch matrix</p>
              </div>
            </div>

            <div className="border-2 border-magenta-500 bg-black/40 p-4">
              <h2 className="text-sm font-bold text-magenta-500 uppercase tracking-widest mb-4 flex items-center gap-2">
                <Cpu size={14} />
                HARDWARE_STATE
              </h2>
              <div className="space-y-4">
                <div className="h-2 bg-magenta-900/30 border border-magenta-500 overflow-hidden">
                  <motion.div 
                    className="h-full bg-magenta-500"
                    animate={{ width: ['20%', '80%', '40%', '90%', '60%'] }}
                    transition={{ repeat: Infinity, duration: 2 }}
                  />
                </div>
                <div className="h-2 bg-cyan-900/30 border border-cyan-500 overflow-hidden">
                  <motion.div 
                    className="h-full bg-cyan-400"
                    animate={{ width: ['90%', '30%', '70%', '10%', '50%'] }}
                    transition={{ repeat: Infinity, duration: 3 }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Center Column - Game Console */}
          <div className="lg:col-span-6 flex flex-col items-center gap-4">
            <div className="w-full flex justify-between px-2 text-[10px] text-cyan-900 font-bold uppercase">
              <span>VIEWPORT_01</span>
              <span>60_FPS_LOCKED</span>
            </div>
            <SnakeGame onScoreChange={setScore} />
            <div className="w-full border-t-2 border-cyan-900 pt-4 text-center">
              <p className="text-[10px] text-cyan-900 font-bold uppercase tracking-[0.5em]">
                USE_ARROWS_TO_NAVIGATE_THE_VOID
              </p>
            </div>
          </div>

          {/* Right Column - Audio Module */}
          <div className="lg:col-span-3 space-y-6">
            <div className="flex items-center gap-2 px-2">
              <Database size={16} className="text-magenta-500" />
              <span className="text-xs font-bold uppercase tracking-widest text-cyan-900">AUDIO_STORAGE</span>
            </div>
            <MusicPlayer />
            
            <div className="border-2 border-cyan-500 bg-black/40 p-4">
              <h2 className="text-sm font-bold text-cyan-400 uppercase tracking-widest mb-4">PREVIOUS_SESSIONS</h2>
              <div className="space-y-3 font-mono text-[10px]">
                {[
                  { name: 'GHOST_IN_SHELL', score: 1240 },
                  { name: 'VOID_RUNNER', score: 980 },
                  { name: 'PIXEL_REAPER', score: 850 },
                ].map((entry, i) => (
                  <div key={i} className="flex items-center justify-between border-b border-cyan-900 pb-1">
                    <span className="text-cyan-900">ID_{i+1} {entry.name}</span>
                    <span className="font-bold text-magenta-500">{entry.score}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Status Bar */}
        <footer className="border-t-4 border-magenta-500 pt-4 flex justify-between items-center text-[10px] font-bold text-cyan-900 uppercase tracking-[0.2em]">
          <div className="flex gap-4">
            <span>LOC: ASIA_SE1</span>
            <span>IP: 127.0.0.1</span>
          </div>
          <div className="animate-pulse">
            SYSTEM_STATUS: NOMINAL // NO_THREATS_DETECTED
          </div>
          <div>
            © 2026_NEON_CORP
          </div>
        </footer>
      </main>
    </div>
  );
}
