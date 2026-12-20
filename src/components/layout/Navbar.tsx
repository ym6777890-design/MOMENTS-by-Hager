import * as React from "react";
import { useTranslation } from "react-i18next";
import { Menu, X, Globe } from "lucide-react";
import { cn } from "@/lib/utils";

export const Navbar = () => {
  const { t, i18n } = useTranslation();
  const [isOpen, setIsOpen] = React.useState(false);
  const [isScrolled, setIsScrolled] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleLang = () => {
    const next = i18n.language === "ar" ? "en" : "ar";
    i18n.changeLanguage(next);
    document.documentElement.dir = next === "ar" ? "rtl" : "ltr";
    document.documentElement.lang = next;
  };

  const navItems = [
    { key: "home", href: "#", label: t("nav.home") },
    { key: "story", href: "#story", label: t("nav.story") },
    { key: "services", href: "#services", label: t("nav.services") },
    { key: "portfolio", href: "#portfolio", label: t("nav.portfolio") },
    { key: "book", href: "#booking", label: t("nav.book") },
  ];

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isScrolled
          ? "bg-cream/95 backdrop-blur-md border-b border-dusty-rose/30"
          : "bg-transparent",
      )}
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-20">
          <a
            href="#"
            className="flex items-center gap-2 font-serif text-2xl font-bold text-warm-brown tracking-tight"
          >
            <span className="text-champagne">M</span>OMENTS
          </a>

          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <a
                key={item.key}
                href={item.href}
                className="text-sm font-medium text-warm-brown/70 hover:text-champagne transition-colors"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contact"
              className="text-sm font-medium text-warm-brown/70 hover:text-champagne transition-colors"
            >
              {t("nav.contact")}
            </a>
            <button
              onClick={toggleLang}
              className="flex items-center gap-2 text-sm font-medium text-warm-brown/70 hover:text-champagne transition-colors"
            >
              <Globe className="w-4 h-4" />
              {i18n.language === "ar" ? t("lang.en") : t("lang.ar")}
            </button>
          </div>

          <div className="md:hidden flex items-center gap-4">
            <button
              onClick={toggleLang}
              className="text-warm-brown/70 hover:text-champagne"
            >
              <Globe className="w-5 h-5" />
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-warm-brown/70 hover:text-champagne"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-cream border-t border-dusty-rose/30">
          <div className="max-w-7xl mx-auto px-6 py-4 space-y-4">
            {navItems.map((item) => (
              <a
                key={item.key}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="block py-3 text-base font-medium text-warm-brown hover:text-champagne transition-colors"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};
