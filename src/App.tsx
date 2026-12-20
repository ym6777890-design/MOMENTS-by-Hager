import * as React from "react";
import { useTranslation } from "react-i18next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Preloader } from "@/components/layout/Preloader";
import { Hero } from "@/components/sections/Hero";
import { BrandStory } from "@/components/sections/BrandStory";
import { Services } from "@/components/sections/Services";
import { DiscoverMoment } from "@/components/sections/DiscoverMoment";
import { MoodSelector } from "@/components/sections/MoodSelector";
import { Portfolio } from "@/components/sections/Portfolio";
import { BookingForm } from "@/components/sections/BookingForm";
import { AdminDashboard } from "@/components/admin/AdminDashboard";

export default function App() {
  const { i18n } = useTranslation();
  const [showPreloader, setShowPreloader] = React.useState(true);
  const [isAdmin, setIsAdmin] = React.useState(false);

  React.useEffect(() => {
    const savedLang = localStorage.getItem("moments-lang");
    if (savedLang && (savedLang === "ar" || savedLang === "en")) {
      i18n.changeLanguage(savedLang);
      document.documentElement.dir = savedLang === "ar" ? "rtl" : "ltr";
      document.documentElement.lang = savedLang;
    }
  }, [i18n]);

  const handlePreloaderFinish = () => {
    setShowPreloader(false);
  };

  const handleAdminLogout = () => {
    setIsAdmin(false);
  };

  const changeLanguage = (lang: "ar" | "en") => {
    i18n.changeLanguage(lang);
    localStorage.setItem("moments-lang", lang);
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.documentElement.lang = lang;
  };

  const currentDir = document.documentElement.dir;

  return (
    <div className="App" dir={currentDir} lang={i18n.language}>
      {showPreloader ? (
        <Preloader onFinish={handlePreloaderFinish} />
      ) : (
        <>
          {!isAdmin ? (
            <>
              <Navbar />
              <main className="flex-grow">
                <Hero />
                <BrandStory />
                <Services />
                <DiscoverMoment />
                <MoodSelector />
                <Portfolio />
                <BookingForm />
              </main>
              <Footer />
            </>
          ) : (
            <AdminDashboard />
          )}

          {!isAdmin && (
            <div className="fixed bottom-6 left-6 z-50 flex gap-3">
              <button
                onClick={() => changeLanguage("ar")}
                className="w-10 h-10 rounded-full bg-warm-brown flex items-center justify-center text-cream hover:bg-deep-gold transition-colors text-xs font-bold"
              >
                AR
              </button>
              <button
                onClick={() => changeLanguage("en")}
                className="w-10 h-10 rounded-full bg-champagne flex items-center justify-center text-warm-brown hover:bg-deep-gold transition-colors text-xs font-bold"
              >
                EN
              </button>
            </div>
          )}

          {isAdmin && (
            <div className="fixed bottom-6 right-6 z-50">
              <button
                onClick={handleAdminLogout}
                className="px-4 py-2 bg-warm-brown text-cream rounded-full font-medium text-sm hover:bg-deep-gold transition-colors"
              >
                تسجيل الخروج
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
