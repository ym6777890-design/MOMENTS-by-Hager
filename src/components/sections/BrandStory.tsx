import { useTranslation } from "react-i18next";
import { Quote, Sparkles, Heart } from "lucide-react";
import { AnimatedLine, SignatureAnimation } from "@/components/layout/AnimatedLine";
const storyImage = `${import.meta.env.BASE_URL}assets/gallery/engagement-signature.webp`;
export const BrandStory = () => {
  const { t, i18n } = useTranslation();

  const storyPoints = [
    {
      icon: Heart,
      titleAr: "حب التفاصيل",
      titleEn: "Love for Details",
      textAr: "كل تفصيلة صغيرة يمكن أن تغير تمامًا جو المناسبة",
      textEn: "Every small detail can completely change the atmosphere of an occasion",
    },
    {
      icon: Sparkles,
      titleAr: "لمسة شخصية",
      titleEn: "Personal Touch",
      textAr: "هاجر تصمم وتنفيذ جميع الديكورات بنفسها",
      textEn: "Hager personally designs and executes every decoration",
    },
    {
      icon: Quote,
      titleAr: "لحظات لا تُنسى",
      titleEn: "Unforgettable Moments",
      textAr: "نؤمن بأن كل مناسبة يمكن أن تصبح لا تُنسى بالجمال المناسب",
      textEn: "We believe every occasion can become unforgettable with the right beauty",
    },
  ];

  return (
    <section
      id="story"
      className="py-24 bg-cream relative overflow-hidden"
    >
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-champagne to-transparent" />
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5">
            <div className="mb-8">
              <AnimatedLine color="var(--color-champagne)" className="w-24 mb-6" />
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-warm-brown mb-6">
                {t("story.title")}
              </h2>
            </div>

            <div className="mb-10">
              <div className="flex items-start gap-4">
                <Quote className="w-6 h-6 text-champagne mt-1 flex-shrink-0" />
                <div>
                  <p className="font-serif text-xl text-warm-brown/80 leading-relaxed italic">
                    "{t("story.content")}"
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              {storyPoints.map((point, idx) => (
                <div key={idx} className="flex items-start gap-4 p-4 bg-dusty-rose/10 rounded-lg hover:bg-dusty-rose/20 transition-colors">
                  <point.icon className="w-5 h-5 text-champagne mt-0.5 flex-shrink-0" />
                  <div>
                    <h3 className="font-serif font-bold text-warm-brown mb-1">
                      {i18n.language === "ar" ? point.titleAr : point.titleEn}
                    </h3>
                    <p className="text-dusty-rose/80 text-sm leading-relaxed">
                      {i18n.language === "ar" ? point.textAr : point.textEn}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="relative h-[500px] bg-dusty-rose rounded-2xl overflow-hidden">
              <img
                src={storyImage}
                alt="تفصيل من ديكور خطوبة من تنفيذ MOMENTS by Hager"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-4">
            <AnimatedLine color="var(--color-deep-gold)" className="w-20 h-[1px]" />
            <SignatureAnimation />
            <AnimatedLine color="var(--color-deep-gold)" className="w-20 h-[1px]" />
          </div>
        </div>
      </div>
    </section>
  );
};
