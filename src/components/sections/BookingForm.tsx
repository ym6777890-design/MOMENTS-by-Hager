import * as React from "react";
import { useTranslation } from "react-i18next";
import { sendBookingRequest } from "@/lib/bookings";
import { OCCASION_TYPES, STYLE_OPTIONS } from "@/lib/constants";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Form";
import { Select } from "@/components/ui/Form";
import { Textarea } from "@/components/ui/Form";
import { ArrowRight, CheckCircle } from "lucide-react";

const steps = [
  { id: 1, titleKey: "الخطوة 1: بياناتك" },
  { id: 2, titleKey: "الخطوة 2: تفاصيل المناسبة" },
  { id: 3, titleKey: "الخطوة 3: التأكيد" },
];

export const BookingForm = () => {
  const { i18n } = useTranslation();
  const [step, setStep] = React.useState(1);
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [submitted, setSubmitted] = React.useState(false);

  const [formData, setFormData] = React.useState({
    name: "",
    phone: "",
    occasion: "",
    date: "",
    location: "",
    style: "",
    details: "",
  });
  const [errors, setErrors] = React.useState<Record<string, string>>({});
  const [submitError, setSubmitError] = React.useState("");
  const validateStep = (): boolean => {
    const current = formData;
    const newErrors: Record<string, string> = {};

    if (step === 1) {
      if (!current.name.trim()) newErrors.name = "الاسم مطلوب";
      if (!current.phone.trim()) newErrors.phone = "رقم الهاتف مطلوب";
    } else if (step === 2) {
      if (!current.occasion) newErrors.occasion = "يرجى اختيار مناسبة";
      if (!current.date) newErrors.date = "يرجى اختيار التاريخ";
      if (!current.location.trim()) newErrors.location = "يرجى إدخال الموقع";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateStep()) return;

    setIsSubmitting(true);
    try {
      await sendBookingRequest(formData);
      setSubmitted(true);
    } catch (err) {
      console.error(err);
      setSubmitError("تعذر إرسال الطلب حاليًا. يرجى المحاولة مرة أخرى.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const nextStep = () => {
    if (validateStep()) setStep((prev) => prev + 1);
  };

  const prevStep = () => setStep((prev) => prev - 1);

  if (submitted) {
    return (
      <section id="booking" className="py-24 bg-cream">
        <div className="max-w-2xl mx-auto px-6 text-center">
          <div className="w-16 h-16 bg-champagne rounded-full flex items-center justify-center mx-auto mb-8">
            <CheckCircle className="w-8 h-8 text-warm-brown" />
          </div>
          <h2 className="font-serif text-3xl font-bold text-warm-brown mb-4">
            تم إرسال طلبك بنجاح!
          </h2>
          <p className="text-dusty-rose/80 text-lg">
            سنتواصل معك قريبًا عبر واتساب.
          </p>
          <Button variant="gold" onClick={() => {
            setSubmitted(false);
            setStep(1);
            setFormData({ name: "", phone: "", occasion: "", date: "", location: "", style: "", details: "" });
            setErrors({});
            setSubmitError("");
          }}>
            طلب جديد
          </Button>
        </div>
      </section>
    );
  }

  return (
    <section id="booking" className="py-24 bg-warm-brown relative overflow-hidden">
      <div className="absolute inset-0 bg-champagne/5" />
      <div className="max-w-3xl mx-auto px-6 relative z-10">
        <div className="mb-12 text-center">
          <div className="flex items-center justify-center gap-2 mb-6">
            <span className="w-1 h-1 bg-champagne rounded-full" />
            <span className="text-champagne font-serif font-bold text-sm tracking-[0.3em] uppercase">
              احجز مناسبتك
            </span>
            <span className="w-1 h-1 bg-champagne rounded-full" />
          </div>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-cream mb-6">
            احجز مناسبتك
          </h2>
          <p className="text-dusty-rose/90 text-lg max-w-xl mx-auto leading-relaxed">
            املأ النموذج وسنتواصل معك في أقرب وقت
          </p>
        </div>

        <div className="mb-8 flex justify-between text-champagne font-medium text-sm uppercase tracking-wider">
          {steps.map((s) => (
            <div
              key={s.id}
              className={`flex items-center gap-2 ${
                step >= s.id ? "text-cream font-bold" : "text-dusty-rose/50"
              }`}
            >
              <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs ${
                step >= s.id ? "bg-warm-brown text-cream" : "bg-transparent border border-dusty-rose text-dusty-rose/40"
              }`}>
                {s.id}
              </div>
              {s.titleKey}
              {step > s.id && <span className="text-warm-brown"><ArrowRight className="w-3 h-3" /></span>}
            </div>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {submitError && (
            <p role="alert" className="rounded-lg border border-dusty-rose/40 bg-cream px-4 py-3 text-sm text-warm-brown">
              {submitError}
            </p>
          )}
          {step === 1 && (
            <>
              <div className="grid md:grid-cols-2 gap-6">
                <Input
                  label="اسمك الكامل"
                  value={formData.name}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
                  error={errors.name}
                  required
                />
                <Input
                  label="رقم الهاتف"
                  type="tel"
                  value={formData.phone}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFormData((prev) => ({ ...prev, phone: e.target.value }))}
                  error={errors.phone}
                  required
                />
              </div>
            </>
          )}

          {step === 2 && (
            <>
              <div className="grid md:grid-cols-2 gap-6">
                <Select
                  label="نوع المناسبة"
                  value={formData.occasion}
                  onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setFormData((prev) => ({ ...prev, occasion: e.target.value }))}
                  error={errors.occasion}
                >
                  <option value="">اختر مناسبة</option>
                  {OCCASION_TYPES.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {i18n.language === "ar" ? opt.labelAr : opt.labelEn}
                    </option>
                  ))}
                </Select>
                <Input
                  label="تاريخ الحدث"
                  type="date"
                  value={formData.date}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFormData((prev) => ({ ...prev, date: e.target.value }))}
                  error={errors.date}
                />
              </div>
              <Input
                label="الموقع"
                value={formData.location}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFormData((prev) => ({ ...prev, location: e.target.value }))}
                error={errors.location}
              />
              <Select
                label="النمط المفضل"
                value={formData.style}
                onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setFormData((prev) => ({ ...prev, style: e.target.value }))}
              >
                <option value="">اختر نمطًا</option>
                {STYLE_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {i18n.language === "ar" ? opt.labelAr : opt.labelEn}
                  </option>
                ))}
              </Select>
              <Textarea
                label="تفاصيل إضافية"
                value={formData.details}
                onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setFormData((prev) => ({ ...prev, details: e.target.value }))}
              />
            </>
          )}

          <div className="flex justify-between pt-4">
            {step > 1 && (
              <Button
                variant="outline"
                type="button"
                onClick={prevStep}
              >
                رجوع
              </Button>
            )}
            {step < 3 ? (
              <Button variant="gold" type="button" onClick={nextStep}>
                التالي <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            ) : (
              <Button variant="gold" type="submit" disabled={isSubmitting}>
                {isSubmitting ? "جاري الإرسال..." : "إرسال الطلب"}
              </Button>
            )}
          </div>
        </form>
      </div>
    </section>
  );
};
