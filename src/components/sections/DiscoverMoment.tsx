import * as React from "react";
import { useTranslation } from "react-i18next";
import { ChevronRight } from "lucide-react";

const occasions = [
  { value: "all", labelAr: "جميع المناسبات", labelEn: "All Occasions" },
  { value: "engagement", labelAr: "خطوبة", labelEn: "Engagement" },
  { value: "fatha", labelAr: "فَتْحَة", labelEn: "Fatha" },
  { value: "birthday", labelAr: "عيد ميلاد", labelEn: "Birthday" },
  { value: "sebou", labelAr: "سبوع", labelEn: "Sebou" },
  { value: "henna", labelAr: "حنة", labelEn: "Henna" },
];

export const DiscoverMoment = () => {
  const { t, i18n } = useTranslation();
  const [selected, setSelected] = React.useState("all");

  return (
    <section id="discover" className="py-24 bg-cream relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="scroll-reveal text-center mb-12">
          <div className="flex items-center justify-center gap-2 mb-6">
            <span className="w-1 h-1 bg-deep-gold rounded-full" />
            <span className="text-deep-gold font-serif font-bold text-sm tracking-[0.3em] uppercase">
              {t("discover.title")}
            </span>
            <span className="w-1 h-1 bg-deep-gold rounded-full" />
          </div>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-warm-brown mb-6">
            {t("discover.title")}
          </h2>
          <p className="text-dusty-rose/80 text-lg max-w-2xl mx-auto leading-relaxed">
            {t("discover.subtitle")}
          </p>
        </div>

        <div className="scroll-reveal mb-12 flex flex-wrap justify-center gap-3" style={{ transitionDelay: "0.2s" }}>
          {occasions.map((occ) => (
            <button
              key={occ.value}
              onClick={() => setSelected(occ.value)}
              className={`px-6 py-3 rounded-full font-medium text-sm transition-all ${
                selected === occ.value
                  ? "bg-warm-brown text-cream shadow-md"
                  : "bg-cream border border-dusty-rose text-warm-brown/70 hover:bg-warm-brown hover:text-cream"
              }`}
            >
              {i18n.language === "ar" ? occ.labelAr : occ.labelEn}
            </button>
          ))}
        </div>

        <div className="scroll-reveal grid md:grid-cols-2 lg:grid-cols-3 gap-8" style={{ transitionDelay: "0.3s" }}>
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="group relative overflow-hidden rounded-2xl cursor-pointer">
              <div className="image-placeholder w-full h-64 group-hover:scale-105 transition-transform duration-500">
                placeholder image {i}
              </div>
              <div className="absolute inset-0 bg-warm-brown/90 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center">
                <ChevronRight className="w-6 h-6 text-champagne mb-2" />
                <span className="text-cream font-serif font-bold">
                  View Details
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
