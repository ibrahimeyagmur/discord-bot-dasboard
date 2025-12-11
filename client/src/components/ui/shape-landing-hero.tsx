"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

function EllipseGradient({ className }: { className?: string }) {
  return (
    <svg
      className={cn("absolute pointer-events-none", className)}
      viewBox="0 0 800 800"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle cx="400" cy="400" r="400" fill="url(#ellipse-gradient)" />
      <defs>
        <radialGradient
          id="ellipse-gradient"
          cx="0"
          cy="0"
          r="1"
          gradientUnits="userSpaceOnUse"
          gradientTransform="translate(400 400) rotate(90) scale(400)"
        >
          <stop stopColor="#5865F2" stopOpacity="0.2" />
          <stop offset="1" stopColor="#5865F2" stopOpacity="0" />
        </radialGradient>
      </defs>
    </svg>
  );
}

function FloatingShape({
  className,
  delay = 0,
  duration = 20,
  size = 100,
}: {
  className?: string;
  delay?: number;
  duration?: number;
  size?: number;
}) {
  return (
    <motion.div
      className={cn(
        "absolute rounded-full bg-gradient-to-br from-primary-500/20 to-secondary-500/20 blur-xl",
        className
      )}
      style={{ width: size, height: size }}
      animate={{
        y: [0, -30, 0],
        x: [0, 15, 0],
        scale: [1, 1.1, 1],
        rotate: [0, 180, 360],
      }}
      transition={{
        duration,
        delay,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    />
  );
}

function GeometricShape({
  className,
  delay = 0,
}: {
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      className={cn(
        "absolute w-16 h-16 border border-primary-500/20 rounded-lg",
        className
      )}
      initial={{ opacity: 0, scale: 0.5, rotate: 0 }}
      animate={{
        opacity: [0.2, 0.5, 0.2],
        scale: [0.8, 1, 0.8],
        rotate: [0, 90, 180],
      }}
      transition={{
        duration: 15,
        delay,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    />
  );
}

interface HeroGeometricProps {
  badge?: string;
  title1?: string;
  title2?: string;
  children?: React.ReactNode;
  className?: string;
}

export function HeroGeometric({
  badge,
  title1,
  title2,
  children,
  className,
}: HeroGeometricProps) {
  return (
    <section
      className={cn(
        "relative min-h-screen flex items-center justify-center overflow-hidden bg-black -mt-20 pt-20",
        className
      )}
    >
      {/* Background Effects */}
      <div className="absolute inset-0">
        <EllipseGradient className="w-[800px] h-[800px] -top-[200px] -left-[200px] opacity-50" />
        <EllipseGradient className="w-[600px] h-[600px] -bottom-[100px] -right-[100px] opacity-30" />
      </div>

      {/* Floating Shapes */}
      <FloatingShape
        className="top-20 left-[10%]"
        size={120}
        delay={0}
        duration={25}
      />
      <FloatingShape
        className="top-40 right-[15%]"
        size={80}
        delay={2}
        duration={20}
      />
      <FloatingShape
        className="bottom-32 left-[20%]"
        size={100}
        delay={4}
        duration={22}
      />
      <FloatingShape
        className="bottom-20 right-[25%]"
        size={60}
        delay={1}
        duration={18}
      />

      {/* Geometric Shapes */}
      <GeometricShape className="top-32 left-[5%]" delay={0} />
      <GeometricShape className="top-20 right-[10%]" delay={2} />
      <GeometricShape className="bottom-40 left-[15%]" delay={4} />
      <GeometricShape className="bottom-32 right-[5%]" delay={1} />

      {/* Grid Pattern */}
      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                           linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: "50px 50px",
        }}
      />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center">
        {badge && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center px-4 py-1.5 rounded-full bg-white/5 border border-white/10 mb-8"
          >
            <span className="text-sm font-medium text-slate-400">{badge}</span>
          </motion.div>
        )}

        {(title1 || title2) && (
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-slate-50 leading-tight"
          >
            {title1 && <span className="block">{title1}</span>}
            {title2 && (
              <span className="block bg-gradient-to-r from-primary-400 to-secondary-400 bg-clip-text text-transparent">
                {title2}
              </span>
            )}
          </motion.h1>
        )}

        {children && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            {children}
          </motion.div>
        )}
      </div>
    </section>
  );
}
