import * as React from "react";
import { useTranslation } from "react-i18next";
import { Search, X, ChevronLeft, ChevronRight } from "lucide-react";

const filterOptions = [
  { value: "all", labelAr: "الجميع", labelEn: "All" },
  { value: "engagement", labelAr: "خطوبة", labelEn: "Engagement" },
  { value: "fatha", labelAr: "فَتْحَة", labelEn: "Fatha" },
  { value: "birthday", labelAr: "عيد ميلاد", labelEn: "Birthday" },
  { value: "sebou", labelAr: "سبوع", labelEn: "Sebou" },
  { value: "henna", labelAr: "حنة", labelEn: "Henna" },
];

const portfolioItems = [
  { id: 1, occasion: "engagement", image: "engagement-mirror.webp", alt: "ديكور خطوبة بتفاصيل وردية ومرايا" },
  { id: 2, occasion: "engagement", image: "engagement-signature.webp", alt: "تنسيق خطوبة بعلامة ترحيبية وزهور" },
  { id: 3, occasion: "engagement", image: "engagement-stage.webp", alt: "ركنة خطوبة بتنسيق فاخر" },
  { id: 4, occasion: "fatha", image: "red-fatha-stage.webp", alt: "ديكور فَتْحَة باللونين الأحمر والأبيض" },
  { id: 5, occasion: "fatha", image: "fatha-backdrop.webp", alt: "خلفية مناسبات بتفاصيل ذهبية" },
  { id: 6, occasion: "birthday", image: "birthday-yellow.webp", alt: "ديكور عيد ميلاد بتقويم بالونات أصفر" },
  { id: 7, occasion: "birthday", image: "birthday-sign.webp", alt: "تنسيق عيد ميلاد بإطار ترحيبي" },
  { id: 8, occasion: "sebou", image: "baby-sobou.webp", alt: "ديكور سبوع بألوان زرقاء وذهبية" },
  { id: 9, occasion: "sebou", image: "baby-blue-entrance.webp", alt: "مدخل سبوع بتنسيق أزرق وذهبي" },
  { id: 10, occasion: "henna", image: "henna-flowers.webp", alt: "ديكور حنة بتنسيق زهور راقي" },
  { id: 11, occasion: "custom", image: "wedding-white-stage.webp", alt: "تصميم مناسبات مخصص باللون الأبيض" },
  { id: 12, occasion: "custom", image: "circular-mirror.webp", alt: "تفصيل مرايا وورود لتصميم مخصص" },
];

const occasionLabels: Record<string, string> = {
  engagement: "خطوبة",
  fatha: "فَتْحَة",
  birthday: "عيد ميلاد",
  sebou: "سبوع",
  henna: "حنة",
  custom: "مخصص",
};

export const Portfolio = () => {
  const { i18n } = useTranslation();
  const [filter, setFilter] = React.useState("all");
  const [lightboxOpen, setLightboxOpen] = React.useState(false);
  const [currentImage, setCurrentImage] = React.useState<number | null>(null);

  const filteredItems = filter === "all"
    ? portfolioItems
    : portfolioItems.filter((item) => item.occasion === filter);

  return (
    <section id="portfolio" className="py-24 bg-cream relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-12 text-center">
          <div className="flex items-center justify-center gap-2 mb-6">
            <span className="w-1 h-1 bg-warm-brown rounded-full" />
            <span className="text-warm-brown font-serif font-bold text-sm tracking-[0.3em] uppercase">
              معرض أعمالنا
            </span>
            <span className="w-1 h-1 bg-warm-brown rounded-full" />
          </div>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-warm-brown mb-6">
            معرض أعمالنا
          </h2>
          <p className="text-dusty-rose/80 text-lg max-w-2xl mx-auto leading-relaxed">
            إطلالة على لمسات هاجر في المناسبات
          </p>
        </div>

        <div className="mb-12 flex flex-wrap justify-center gap-3">
          {filterOptions.map((opt) => (
            <button
              key={opt.value}
              onClick={() => setFilter(opt.value)}
              className={`px-5 py-2 rounded-full font-medium text-sm transition-all ${
                filter === opt.value
                  ? "bg-warm-brown text-cream shadow-md"
                  : "bg-cream border border-dusty-rose text-warm-brown/70 hover:bg-warm-brown hover:text-cream"
              }`}
            >
              {i18n.language === "ar" ? opt.labelAr : opt.labelEn}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => {
                setCurrentImage(item.id);
                setLightboxOpen(true);
              }}
              className="group relative overflow-hidden rounded-xl cursor-pointer"
            >
              <img
                src={`${import.meta.env.BASE_URL}assets/gallery/${item.image}`}
                alt={item.alt}
                loading="lazy"
                className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <Search className="w-8 h-8 text-cream" />
              </div>
              <span className="absolute bottom-4 left-4 text-cream text-sm font-medium bg-black/40 px-3 py-1 rounded-full">
                {occasionLabels[item.occasion] || item.occasion}
              </span>
            </div>
          ))}
        </div>
      </div>

      {lightboxOpen && currentImage !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setLightboxOpen(false)}
        >
          <div
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-warm-brown flex items-center justify-center text-cream cursor-pointer hover:bg-deep-gold transition-colors"
            onClick={(e: React.MouseEvent) => e.stopPropagation()}
          >
            <X className="w-5 h-5" />
          </div>
          <div className="relative max-w-4xl max-h-[80vh]">
            <button
              onClick={(e: React.MouseEvent) => {
                e.stopPropagation();
                setCurrentImage((prev) => (prev === 1 ? portfolioItems.length : (prev || 1) - 1));
              }}
              className="absolute left-0 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-warm-brown/80 flex items-center justify-center text-cream hover:bg-warm-brown transition-colors z-10"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <img
              src={`${import.meta.env.BASE_URL}assets/gallery/${portfolioItems[currentImage - 1].image}`}
              alt={portfolioItems[currentImage - 1].alt}
              className="w-full max-h-[80vh] object-contain rounded-xl mx-auto"
            />
            <button
              onClick={(e: React.MouseEvent) => {
                e.stopPropagation();
                setCurrentImage((prev) => (prev === portfolioItems.length ? 1 : (prev || 1) + 1));
              }}
              className="absolute right-0 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-warm-brown/80 flex items-center justify-center text-cream hover:bg-warm-brown transition-colors z-10"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}
    </section>
  );
};
