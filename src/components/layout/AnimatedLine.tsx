import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";

export const AnimatedLine: React.FC<{ color?: string; className?: string }> = ({ color = "var(--color-champagne)", className }) => {
  return (
    <motion.div
      initial={{ width: 0 }}
      animate={{ width: "100%" }}
      transition={{ duration: 1.2, ease: "easeInOut" }}
      className={`h-1 bg-gradient-to-r from-transparent via-current to-transparent ${className || ""}`}
      style={{ backgroundColor: color }}
    />
  );
};

export const SignatureAnimation: React.FC = () => {
  return (
    <svg
      className="w-64 h-24 mx-auto"
      viewBox="0 0 200 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        className="signature-path"
        d="M 20 60 Q 40 20 60 60 T 100 60 T 140 60 T 180 60"
        stroke="var(--color-deep-gold)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  );
};

export const GoldParticles: React.FC<{ count?: number }> = ({ count = 20 }) => {
  const particles = React.useMemo(
    () =>
      Array.from({ length: count }, (_, i) => {
        const angle = (i + 1) * 137.508 * (Math.PI / 180);
        return {
          id: i,
          left: 50 + Math.cos(angle) * (24 + (i % 5) * 8),
          top: 50 + Math.sin(angle) * (24 + (i % 7) * 6),
          size: 2 + (i % 4),
          delay: (i % 5) * 0.8,
          duration: 4 + (i % 4),
        };
      }),
    [count],
  );

  return (
    <AnimatePresence>
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="particle"
          style={{
            left: `${p.left}%`,
            top: `${p.top}%`,
            width: `${p.size}px`,
            height: `${p.size}px`,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.duration}s`,
            animation: `float ${p.duration}s ease-in-out infinite`,
          }}
        />
      ))}
    </AnimatePresence>
  );
};
