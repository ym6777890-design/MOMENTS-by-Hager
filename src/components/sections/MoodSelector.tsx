import { useTranslation } from "react-i18next";
import { Moon, Heart, Crown, Diamond } from "lucide-react";

const moods = [
  {
    id: "calm",
    titleAr: "هادئ",
    titleEn: "Calm",
    descAr: "ألوان ناعمة وتصاميم بسيطة تناسب المناسبات الهادئة",
    descEn: "Soft colors and simple designs for calm occasions",
    color: "bg-dusty-rose/20",
    icon: Moon,
  },
  {
    id: "romantic",
    titleAr: "رومانسي",
    titleEn: "Romantic",
    descAr: "تصاميم رومانسية مع لمسات من색 الوردي الغباري",
    descEn: "Romantic designs with dusty rose touches",
    color: "bg-dusty-rose/30",
    icon: Heart,
  },
  {
    id: "classic",
    titleAr: "كلاسيكي",
    titleEn: "Classic",
    descAr: "تصاميم كلاسيكية خالدة بألوان ذهبية وبنية",
    descEn: "Timeless classic designs with gold and brown tones",
    color: "bg-champagne/20",
    icon: Crown,
  },
  {
    id: "luxurious",
    titleAr: "فاخر",
    titleEn: "Luxurious",
    descAr: "تصاميم فاخرة وباهظة للمناسبات الكبيرة",
    descEn: "Luxurious designs for grand occasions",
    color: "bg-warm-brown/20",
    icon: Diamond,
  },
];

export const MoodSelector = () => {
  const { i18n } = useTranslation();

  return (
    <section id="mood" className="py-24 bg-warm-brown relative overflow-hidden">
      <div className="absolute inset-0 bg-champagne/3" />
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="mb-16 text-center">
          <div className="flex items-center justify-center gap-2 mb-6">
            <span className="w-1 h-1 bg-champagne rounded-full" />
            <span className="text-champagne font-serif font-bold text-sm tracking-[0.3em] uppercase">
              اختر حالة مزاجك
            </span>
            <span className="w-1 h-1 bg-champagne rounded-full" />
          </div>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-cream mb-6">
            اختر حالة مزاجك
          </h2>
          <p className="text-dusty-rose/60 text-lg max-w-2xl mx-auto leading-relaxed">
            استكشف تصاميمنا حسب الحالة المزاجية للمناسبة
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {moods.map((mood) => {
            const Icon = mood.icon;
            return (
              <div
                key={mood.id}
                className={`group relative rounded-2xl p-8 cursor-pointer border transition-all ${mood.color} border-champagne/20 hover:border-champagne hover:bg-champagne/10 hover:-translate-y-2`}
              >
                <div className="w-14 h-14 rounded-full bg-champagne/20 flex items-center justify-center mb-6 group-hover:bg-champagne transition-colors">
                  <Icon className="w-7 h-7 text-warm-brown group-hover:text-cream" />
                </div>
                <h3 className="font-serif font-bold text-cream text-xl mb-3">
                  {i18n.language === "ar" ? mood.titleAr : mood.titleEn}
                </h3>
                <p className="text-dusty-rose/60 text-sm leading-relaxed group-hover:text-champagne transition-colors">
                  {i18n.language === "ar" ? mood.descAr : mood.descEn}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
