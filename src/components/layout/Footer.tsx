import { useTranslation } from "react-i18next";
import { Phone } from "lucide-react";

export const Footer = () => {
  const { t } = useTranslation();

  const contactLinks = [
    { icon: Phone, label: t("contact.phone"), href: "tel:01104749565" },
  ];

  return (
    <footer className="bg-warm-brown text-cream pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div>
            <a
              href="#"
              className="inline-block font-serif text-2xl font-bold text-champagne tracking-tight mb-6"
            >
              <span className="text-cream">M</span>OMENTS
            </a>
            <p className="text-dusty-rose/80 text-sm leading-relaxed">
              {t("footer.subtitle")}
            </p>
          </div>

          <div>
            <h4 className="text-xl font-serif font-bold text-champagne mb-6">
              {t("contact.area")}
            </h4>
            <ul className="space-y-3 text-dusty-rose/80 text-sm">
              {contactLinks.map((link, idx) => (
                <li key={idx} className="flex items-center gap-3">
                  <link.icon className="w-4 h-4 text-champagne" />
                  <a
                    href={link.href}
                    className="hover:text-cream transition-colors"
                    target={link.href.startsWith("http") ? "_blank" : undefined}
                    rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xl font-serif font-bold text-champagne mb-6">
              خدماتنا
            </h4>
            <ul className="space-y-3 text-dusty-rose/80 text-sm">
              <li className="hover:text-cream transition-colors">الخطوبة</li>
              <li className="hover:text-cream transition-colors">الفَتْحَة</li>
              <li className="hover:text-cream transition-colors">أعياد الميلاد</li>
              <li className="hover:text-cream transition-colors">السبوع</li>
              <li className="hover:text-cream transition-colors">الحنة</li>
              <li className="hover:text-cream transition-colors">تصاميم مخصصة</li>
            </ul>
          </div>

          <div>
            <h4 className="text-xl font-serif font-bold text-champagne mb-6">
              تواصل معنا
            </h4>
            <p className="text-dusty-rose/80 text-sm mb-6">
              نعمل في القاهرة والجيزة للمناسبات المنزلية والأماكن الصغيرة
            </p>
            <div className="flex gap-4">
              {[
                { label: "واتساب", url: "https://wa.me/201104749565", Icon: Phone },
              ].map(({ url, Icon }, idx) => (
                <a
                  key={idx}
                  href={url}
                  className="w-10 h-10 rounded-full bg-champagne/20 flex items-center justify-center text-champagne hover:bg-champagne hover:text-warm-brown transition-all"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-champagne/30 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-dusty-rose/60 text-xs">
            <p>{t("footer.rights")}</p>
            <div className="flex gap-6 text-dusty-rose/50">
              <span>تصميم وتطوير</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
