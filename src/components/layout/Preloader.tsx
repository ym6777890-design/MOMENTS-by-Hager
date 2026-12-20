import * as React from "react";
import { Sparkles } from "lucide-react";

interface PreloaderProps {
  onFinish: () => void;
}

export const Preloader: React.FC<PreloaderProps> = ({ onFinish }) => {
  const [isVisible, setIsVisible] = React.useState(true);

  React.useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
      onFinish();
    }, 2500);
    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <div
      className={`preloader ${isVisible ? "" : "fade-out"} flex flex-col items-center justify-center min-h-screen`}
    >
      <div className="relative w-32 h-32 mb-8">
        <svg className="w-full h-full" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="45" fill="none" stroke="var(--color-champagne)" strokeWidth="3" />
          <circle cx="50" cy="50" r="45" fill="none" stroke="var(--color-deep-gold)" strokeWidth="3">
            <animate
              attributeName="stroke-dashoffset"
              from="282"
              to="0"
              dur="2s"
              repeatCount="indefinite"
            />
          </circle>
        </svg>
        <Sparkles className="absolute -top-4 -right-4 w-6 h-6 text-champagne animate-bounce" />
      </div>
      <h1 className="font-serif text-4xl font-bold text-warm-brown tracking-tight mb-2">
        MOMENTS
      </h1>
      <h1 className="font-serif text-4xl font-bold text-warm-brown tracking-tight mb-8">
        by Hager
      </h1>
      <div className="w-24 h-1 bg-champagne rounded-full" />
    </div>
  );
};
