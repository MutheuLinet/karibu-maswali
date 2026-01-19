'use client';

import { useState, useEffect } from 'react';

interface BackgroundEffectsProps {
  children: React.ReactNode;
}

interface Particle {
  id: number;
  width: string;
  height: string;
  left: string;
  top: string;
  opacity: number;
  animationDuration: string;
  animationDelay: string;
}

export function BackgroundEffects({ children }: BackgroundEffectsProps) {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    const generatedParticles = Array.from({ length: 30 }, (_, i) => ({
      id: i,
      width: `${Math.random() * 4 + 1}px`,
      height: `${Math.random() * 4 + 1}px`,
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      opacity: Math.random() * 0.3 + 0.1,
      animationDuration: `${Math.random() * 10 + 10}s`,
      animationDelay: `${Math.random() * 5}s`,
    }));
    setParticles(generatedParticles);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-cyan-50 relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-pulse"></div>
        <div
          className="absolute top-40 right-10 w-72 h-72 bg-cyan-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"
          style={{ animationDelay: '1s' }}
        ></div>
        <div
          className="absolute -bottom-20 left-1/3 w-72 h-72 bg-pink-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"
          style={{ animationDelay: '2s' }}
        ></div>

        {particles.map((particle) => (
          <div
            key={particle.id}
            className="absolute rounded-full bg-purple-300/30"
            style={{
              width: particle.width,
              height: particle.height,
              left: particle.left,
              top: particle.top,
              opacity: particle.opacity,
              animation: `float ${particle.animationDuration} ease-in-out infinite`,
              animationDelay: particle.animationDelay,
            }}
          />
        ))}
      </div>

      <style jsx>{`
        @keyframes float {
          0%,
          100% {
            transform: translateY(0px) translateX(0px);
          }
          50% {
            transform: translateY(-20px) translateX(10px);
          }
        }

        /* Focus styles for keyboard navigation */
        button:focus-visible {
          outline: 3px solid #8b5cf6;
          outline-offset: 3px;
          border-radius: 0.5rem;
        }

        /* Ensure focus ring is visible on all interactive elements */
        *:focus-visible {
          outline: 3px solid #8b5cf6;
          outline-offset: 3px;
        }
      `}</style>

      {children}
    </div>
  );
}