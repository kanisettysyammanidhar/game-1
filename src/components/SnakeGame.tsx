import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Terminal, Activity, AlertTriangle, Cpu } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

type Point = { x: number; y: number };
type Direction = 'UP' | 'DOWN' | 'LEFT' | 'RIGHT';

const GRID_SIZE = 20;
const INITIAL_SNAKE: Point[] = [
  { x: 10, y: 10 },
  { x: 10, y: 11 },
  { x: 10, y: 12 },
];
const INITIAL_DIRECTION: Direction = 'UP';
const INITIAL_SPEED = 120;

interface SnakeGameProps {
  onScoreChange: (score: number) => void;
}

export const SnakeGame: React.FC<SnakeGameProps> = ({ onScoreChange }) => {
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [food, setFood] = useState<Point>({ x: 5, y: 5 });
  const [direction, setDirection] = useState<Direction>(INITIAL_DIRECTION);
  const [isGameOver, setIsGameOver] = useState(false);
  const [isPaused, setIsPaused] = useState(true);
  const [score, setScore] = useState(0);
  const gameLoopRef = useRef<NodeJS.Timeout | null>(null);

  const generateFood = useCallback((currentSnake: Point[]): Point => {
    let newFood;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      const isOnSnake = currentSnake.some(
        (segment) => segment.x === newFood.x && segment.y === newFood.y
      );
      if (!isOnSnake) break;
    }
    return newFood;
  }, []);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    setFood(generateFood(INITIAL_SNAKE));
    setIsGameOver(false);
    setIsPaused(false);
    setScore(0);
    onScoreChange(0);
  };

  const moveSnake = useCallback(() => {
    if (isPaused || isGameOver) return;

    const head = snake[0];
    const newHead = { ...head };

    switch (direction) {
      case 'UP': newHead.y -= 1; break;
      case 'DOWN': newHead.y += 1; break;
      case 'LEFT': newHead.x -= 1; break;
      case 'RIGHT': newHead.x += 1; break;
    }

    if (
      newHead.x < 0 ||
      newHead.x >= GRID_SIZE ||
      newHead.y < 0 ||
      newHead.y >= GRID_SIZE ||
      snake.some((segment) => segment.x === newHead.x && segment.y === newHead.y)
    ) {
      setIsGameOver(true);
      return;
    }

    const newSnake = [newHead, ...snake];

    if (newHead.x === food.x && newHead.y === food.y) {
      const newScore = score + 10;
      setScore(newScore);
      onScoreChange(newScore);
      setFood(generateFood(newSnake));
      setSnake(newSnake);
    } else {
      newSnake.pop();
      setSnake(newSnake);
    }
  }, [snake, direction, food, isGameOver, isPaused, score, generateFood, onScoreChange]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp': if (direction !== 'DOWN') setDirection('UP'); break;
        case 'ArrowDown': if (direction !== 'UP') setDirection('DOWN'); break;
        case 'ArrowLeft': if (direction !== 'RIGHT') setDirection('LEFT'); break;
        case 'ArrowRight': if (direction !== 'LEFT') setDirection('RIGHT'); break;
        case ' ': setIsPaused((prev) => !prev); break;
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [direction]);

  useEffect(() => {
    if (!isPaused && !isGameOver) {
      gameLoopRef.current = setInterval(moveSnake, INITIAL_SPEED);
    } else {
      if (gameLoopRef.current) clearInterval(gameLoopRef.current);
    }
    return () => {
      if (gameLoopRef.current) clearInterval(gameLoopRef.current);
    };
  }, [moveSnake, isPaused, isGameOver]);

  return (
    <div className="relative font-pixel border-4 border-magenta-500 p-2 bg-black shadow-[0_0_20px_#ff00ff]">
      <div className="flex justify-between items-center mb-2 px-2 text-cyan-400 text-sm">
        <div className="flex items-center gap-2">
          <Terminal size={14} />
          <span>SYS.PROCESS: SNAKE_CORE</span>
        </div>
        <div className="flex items-center gap-2">
          <Activity size={14} className="animate-pulse" />
          <span>STATUS: {isPaused ? 'IDLE' : 'ACTIVE'}</span>
        </div>
      </div>

      <div 
        className="relative grid bg-black border-2 border-cyan-500 overflow-hidden"
        style={{
          gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)`,
          width: '320px',
          height: '320px',
        }}
      >
        {/* Static Noise Overlay */}
        <div className="absolute inset-0 static-bg pointer-events-none z-10" />
        
        {Array.from({ length: GRID_SIZE * GRID_SIZE }).map((_, i) => {
          const x = i % GRID_SIZE;
          const y = Math.floor(i / GRID_SIZE);
          const isSnakeHead = snake[0].x === x && snake[0].y === y;
          const isSnakeBody = snake.slice(1).some((s) => s.x === x && s.y === y);
          const isFood = food.x === x && food.y === y;

          return (
            <div key={i} className="relative w-full h-full flex items-center justify-center border-[0.5px] border-cyan-900/20">
              {isSnakeHead && (
                <div className="z-20 w-full h-full bg-cyan-400 shadow-[0_0_10px_#00ffff] animate-pulse" />
              )}
              {isSnakeBody && (
                <div className="w-full h-full bg-cyan-900/50" />
              )}
              {isFood && (
                <div className="z-10 w-full h-full bg-magenta-500 shadow-[0_0_15px_#ff00ff] animate-glitch" />
              )}
            </div>
          );
        })}
      </div>

      <AnimatePresence>
        {isGameOver && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute inset-0 flex flex-col items-center justify-center bg-black/90 z-30 border-4 border-magenta-500"
          >
            <AlertTriangle size={48} className="text-magenta-500 mb-4 animate-bounce" />
            <h2 className="text-4xl text-magenta-500 mb-2 glitch-text" data-text="CRITICAL FAILURE">CRITICAL FAILURE</h2>
            <p className="text-cyan-400 mb-8 text-xl">DATA_RECOVERED: {score}</p>
            <button
              onClick={resetGame}
              className="px-6 py-2 bg-cyan-500 text-black font-bold border-2 border-white hover:bg-magenta-500 hover:text-white transition-all"
            >
              REBOOT_CORE
            </button>
          </motion.div>
        )}

        {isPaused && !isGameOver && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute inset-0 flex flex-col items-center justify-center bg-black/60 backdrop-blur-sm z-30"
          >
            <Cpu size={48} className="text-cyan-400 mb-4 animate-pulse" />
            <button
              onClick={() => setIsPaused(false)}
              className="px-10 py-4 bg-magenta-500 text-white text-2xl font-bold border-4 border-cyan-400 shadow-[0_0_20px_#ff00ff] hover:scale-105 active:scale-95 transition-all"
            >
              INITIALIZE
            </button>
            <p className="mt-6 text-cyan-400 text-xs tracking-widest animate-pulse">WAITING FOR INPUT...</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
