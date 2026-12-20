export const BOOKING_STATUSES = [
  { value: "new", labelAr: "جديد", labelEn: "New" },
  { value: "contacted", labelAr: "تم التواصل", labelEn: "Contacted" },
  { value: "confirmed", labelAr: "تم التأكيد", labelEn: "Confirmed" },
  { value: "rejected", labelAr: "مرفوض", labelEn: "Rejected" },
  { value: "completed", labelAr: "مكتمل", labelEn: "Completed" },
] as const;

export const OCCASION_TYPES = [
  { value: "engagement", labelAr: "خطوبة", labelEn: "Engagement" },
  { value: "fatha", labelAr: "فَتْحَة", labelEn: "Fatha" },
  { value: "birthday", labelAr: "عيد ميلاد", labelEn: "Birthday" },
  { value: "sebou", labelAr: "سبوع", labelEn: "Sebou" },
  { value: "henna", labelAr: "حنة", labelEn: "Henna" },
  { value: "custom", labelAr: "تصميم مخصص", labelEn: "Custom" },
  { value: "other", labelAr: "أخرى", labelEn: "Other" },
] as const;

export const STYLE_OPTIONS = [
  { value: "calm", labelAr: "هادئ", labelEn: "Calm" },
  { value: "romantic", labelAr: "رومانسي", labelEn: "Romantic" },
  { value: "classic", labelAr: "كلاسيكي", labelEn: "Classic" },
  { value: "luxurious", labelAr: "فاخر", labelEn: "Luxurious" },
] as const;
