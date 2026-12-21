import { useTranslation } from "react-i18next";
import { ArrowRight, Sparkles } from "lucide-react";
import { AnimatedLine } from "@/components/layout/AnimatedLine";
import { Button } from "@/components/ui/Button";

export const Hero = () => {
  const { t } = useTranslation();
  const heroImage = `${import.meta.env.BASE_URL}assets/gallery/engagement-mirror.webp`;

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
    >
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt=""
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-warm-brown/90 via-warm-brown/55 to-warm-brown/20" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center md:text-start">
        <div className="max-w-3xl">
          <AnimatedLine color="#C5A46D" className="w-32 mb-6 md:mx-0 mx-auto" />
          <p className="text-champagne font-serif font-bold text-sm tracking-[0.22em] uppercase mb-5">
            {t("hero.subtitle")}
          </p>
          <h1 className="font-serif text-5xl sm:text-6xl md:text-8xl font-bold text-cream leading-[0.95] mb-7">
            {t("hero.title")}
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-cream/85 max-w-2xl leading-relaxed mb-9">
            تصاميم راقية للمناسبات الخاصة في القاهرة والجيزة، نفّذها هاجر بنفسها بكل عناية وتفصيلة.
          </p>
          <div className="flex flex-col sm:flex-row items-center md:items-start justify-center md:justify-start gap-4">
            <Button variant="gold" size="lg" className="w-full sm:w-auto">
              {t("hero.cta")} <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
            <a
              href="#portfolio"
              className="inline-flex min-h-12 items-center justify-center gap-2 w-full sm:w-auto px-6 border border-cream/70 text-cream rounded-lg font-medium hover:bg-cream hover:text-warm-brown transition-colors"
            >
              <Sparkles className="w-4 h-4" />
              عرض الأعمال
            </a>
          </div>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10">
        <div className="w-1 h-12 bg-champagne/40" />
        <div className="w-3 h-3 bg-champagne rounded-full mt-1" />
      </div>
    </section>
  );
};
