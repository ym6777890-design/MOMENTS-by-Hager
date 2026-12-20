import { useTranslation } from "react-i18next";
import { ArrowRight, Sparkles } from "lucide-react";
import { AnimatedLine } from "@/components/layout/AnimatedLine";
import { Button } from "@/components/ui/Button";

export const Hero = () => {
  const { t } = useTranslation();

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
    >
      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 left-0 w-full h-full bg-cream" />
        <div
          className="absolute top-1/4 right-[-10%] w-[500px] h-[500px] bg-champagne/20 rounded-full blur-[120px]"
        />
        <div
          className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-dusty-rose/20 rounded-full blur-[120px]"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
        <div className="mb-8">
          <AnimatedLine color="var(--color-deep-gold)" className="w-32 mx-auto mb-4" />
          <span className="text-champagne font-serif font-bold text-sm tracking-[0.3em] uppercase">
            {t("hero.subtitle")}
          </span>
        </div>

        <div className="mb-8">
          <h1 className="font-serif text-6xl md:text-8xl font-bold text-warm-brown leading-tight mb-6">
            {t("hero.title")}
          </h1>
        </div>

        <div className="mb-10">
          <p className="text-lg md:text-xl text-dusty-rose/80 max-w-2xl mx-auto leading-relaxed">
            تصاميم راقية للمناسبات الخاصة في القاهرة والجيزة، من تنفيذ هager بنفسها بأيدي خبيرة وقلب مهتم بكل تفصيلة.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button variant="gold" size="lg" className="w-full sm:w-auto">
            {t("hero.cta")} <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
          <Button variant="outline" size="lg" className="w-full sm:w-auto">
            <Sparkles className="w-4 h-4 mr-2" />
            عرض الأعمال
          </Button>
        </div>
      </div>

      <div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10"
        style={{ animation: "bounce 2s infinite" }}
      >
        <div className="w-1 h-12 bg-champagne/40" />
        <div className="w-3 h-3 bg-champagne rounded-full mt-1" />
      </div>
    </section>
  );
};
