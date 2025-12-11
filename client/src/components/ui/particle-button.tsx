"use client";

import {
  useState,
  useCallback,
  type ReactNode,
  type ButtonHTMLAttributes,
} from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

interface Particle {
  id: number;
  x: number;
  y: number;
  angle: number;
  speed: number;
  size: number;
  color: string;
}

interface ParticleButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: "default" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  successDuration?: number;
  particleCount?: number;
  className?: string;
}

const variantStyles = {
  default:
    "bg-primary-500 hover:bg-primary-600 text-white border-transparent shadow-lg hover:shadow-glow",
  outline:
    "bg-transparent hover:bg-primary-500/10 text-primary-400 border-primary-500/50 hover:border-primary-400",
  ghost: "bg-transparent hover:bg-slate-800 text-slate-200 border-transparent",
};

const sizeStyles = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-3 text-base",
  lg: "px-8 py-4 text-lg",
};

export function ParticleButton({
  children,
  variant = "default",
  size = "md",
  successDuration = 1000,
  particleCount = 20,
  className,
  onClick,
  ...props
}: ParticleButtonProps) {
  const [particles, setParticles] = useState<Particle[]>([]);
  const [isAnimating, setIsAnimating] = useState(false);

  const colors = ["#5865F2", "#8B5CF6", "#3B82F6", "#06B6D4", "#10B981"];

  const createParticles = useCallback(
    (e: React.MouseEvent<HTMLButtonElement>) => {
      const rect = e.currentTarget.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const newParticles: Particle[] = Array.from(
        { length: particleCount },
        (_, i) => ({
          id: Date.now() + i,
          x,
          y,
          angle: (Math.PI * 2 * i) / particleCount + Math.random() * 0.5,
          speed: 50 + Math.random() * 100,
          size: 4 + Math.random() * 6,
          color: colors[Math.floor(Math.random() * colors.length)],
        })
      );

      setParticles(newParticles);
      setIsAnimating(true);

      setTimeout(() => {
        setParticles([]);
        setIsAnimating(false);
      }, successDuration);
    },
    [particleCount, successDuration]
  );

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    createParticles(e);
    onClick?.(e);
  };

  return (
    <motion.button
      className={cn(
        "relative overflow-hidden font-medium rounded-lg border transition-all duration-200",
        variantStyles[variant],
        sizeStyles[size],
        className
      )}
      onClick={handleClick}
      whileTap={{ scale: 0.98 }}
      disabled={props.disabled}
      type={props.type}
    >
      <span className="relative z-10">{children}</span>

      <AnimatePresence>
        {isAnimating && (
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            {particles.map((particle) => (
              <motion.div
                key={particle.id}
                className="absolute rounded-full"
                style={{
                  width: particle.size,
                  height: particle.size,
                  backgroundColor: particle.color,
                  left: particle.x,
                  top: particle.y,
                }}
                initial={{ scale: 1, opacity: 1 }}
                animate={{
                  x: Math.cos(particle.angle) * particle.speed,
                  y: Math.sin(particle.angle) * particle.speed,
                  scale: 0,
                  opacity: 0,
                }}
                exit={{ opacity: 0 }}
                transition={{
                  duration: successDuration / 1000,
                  ease: "easeOut",
                }}
              />
            ))}
          </div>
        )}
      </AnimatePresence>

      {/* Ripple effect */}
      <AnimatePresence>
        {isAnimating && (
          <motion.div
            className="absolute inset-0 bg-white/20 rounded-lg"
            initial={{ scale: 0, opacity: 0.5 }}
            animate={{ scale: 2, opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            style={{ transformOrigin: "center" }}
          />
        )}
      </AnimatePresence>
    </motion.button>
  );
}
