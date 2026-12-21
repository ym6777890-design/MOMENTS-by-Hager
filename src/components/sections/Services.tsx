import { useTranslation } from "react-i18next";
import {
  Sparkles,
  Gift,
  Cake,
  Baby,
  Music,
  Scissors,
  Palette,
  MapPin,
} from "lucide-react";
import { Card, CardImage, CardContent, CardTitle, CardDescription } from "@/components/ui/Card";

const services = [
  {
    id: "engagement",
    image: "engagement-mirror.webp",
    icon: Sparkles,
    titleAr: "ديكورات خطوبة",
    titleEn: "Engagement Decorations",
    descAr: "ديكورات راقية لحفلات الخطوبة مع لمسات ذهبية ورومانسية",
    descEn: "Elegant engagement party decorations with golden and romantic touches",
  },
  {
    id: "fatha",
    image: "red-fatha-stage.webp",
    icon: Gift,
    titleAr: "ديكورات فَتْحَة",
    titleEn: "Fatha Decorations",
    descAr: "تصاميم خاصة لحفلات الفَتْحَة بألوان فاخرة وطابع شرقي أصيل",
    descEn: "Special designs for Fatha parties with luxurious colors and authentic Eastern character",
  },
  {
    id: "birthday",
    image: "birthday-yellow.webp",
    icon: Cake,
    titleAr: "أعياد ميلاد",
    titleEn: "Birthday Decorations",
    descAr: "ديكورات مميزة لأعياد الميلاد لجميع الأعمار",
    descEn: "Distinctive birthday decorations for all ages",
  },
  {
    id: "sebou",
    image: "baby-sobou.webp",
    icon: Baby,
    titleAr: "ديكورات سبوع",
    titleEn: "Sebou Decorations",
    descAr: "تصاميم رقيقة ومبهجة لحفلات السبوع",
    descEn: "Delicate and cheerful designs for Sebou parties",
  },
  {
    id: "henna",
    image: "henna-flowers.webp",
    icon: Music,
    titleAr: "حفلات حنة",
    titleEn: "Henna Parties",
    descAr: "ديكورات تقليدية وأنيقة لحفلات الحنة",
    descEn: "Traditional and elegant decorations for Henna parties",
  },
  {
    id: "custom",
    image: "wedding-white-stage.webp",
    icon: Palette,
    titleAr: "تصاميم مخصصة",
    titleEn: "Custom Designs",
    descAr: "تصاميم حسب الطلب تناسب ذوقك الخاص ومناسبتك",
    descEn: "Custom designs tailored to your taste and occasion",
  },
  {
    id: "favors",
    image: "glass-table.webp",
    icon: Scissors,
    titleAr: "هدايا المناسبات",
    titleEn: "Event Favors & Gifts",
    descAr: "هدايا وتذكارات للمناسبات تعبّر عن الامتنان والجمال",
    descEn: "Event favors and gifts that express gratitude and beauty",
  },
];

export const Services = () => {
  const { i18n } = useTranslation();

  return (
    <section
      id="services"
      className="py-24 bg-warm-brown relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-champagne/5" />
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="mb-16 text-center">
          <div className="flex items-center justify-center gap-2 mb-6">
            <span className="w-1 h-1 bg-champagne rounded-full" />
            <span className="text-champagne font-serif font-bold text-sm tracking-[0.3em] uppercase">
              خدماتنا
            </span>
            <span className="w-1 h-1 bg-champagne rounded-full" />
          </div>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-cream mb-6">
            خدماتنا
          </h2>
          <p className="text-dusty-rose/60 text-lg max-w-2xl mx-auto leading-relaxed">
            نصمم المناسبات التي تلمس القلب
          </p>
        </div>

        <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-6">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <Card key={service.id} hover className="group">
                <CardImage
                  src={`${import.meta.env.BASE_URL}assets/gallery/${service.image}`}
                  alt={i18n.language === "ar" ? service.titleAr : service.titleEn}
                  aspect="square"
                />
                <CardContent className="p-6 text-center">
                  <div className="w-12 h-12 bg-champagne/20 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-champagne transition-colors">
                    <Icon className="w-6 h-6 text-warm-brown group-hover:text-cream" />
                  </div>
                  <CardTitle>
                    {i18n.language === "ar" ? service.titleAr : service.titleEn}
                  </CardTitle>
                  <CardDescription>
                    {i18n.language === "ar" ? service.descAr : service.descEn}
                  </CardDescription>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="mt-16">
          <div className="bg-champagne/10 border border-champagne/20 rounded-2xl p-8 text-center">
            <MapPin className="w-6 h-6 text-champagne mx-auto mb-4" />
            <p className="font-serif text-lg text-warm-brown/80 font-bold">
              الخدمة: القاهرة والجيزة - المناسبات المنزلية والأماكن الصغيرة
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
