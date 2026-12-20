export type Language = "ar" | "en";

export interface BookingFormData {
  name: string;
  phone: string;
  occasion: string;
  date: string;
  location: string;
  style: string;
  details: string;
}

export interface BookingRequest {
  id: string;
  customer_name: string;
  phone: string;
  occasion_type: string;
  event_date: string;
  location: string;
  preferred_style: string;
  additional_details: string;
  status: "new" | "contacted" | "confirmed" | "rejected" | "completed";
  created_at: string;
  updated_at: string;
}

export interface Service {
  id: string;
  title: { ar: string; en: string };
  description: { ar: string; en: string };
  icon: string;
}

export interface MoodOption {
  id: string;
  title: { ar: string; en: string };
  description: { ar: string; en: string };
  color: string;
}

export interface PortfolioItem {
  id: string;
  title: { ar: string; en: string };
  occasion: string;
  imageUrl: string;
  width: number;
  height: number;
}

export interface AdminUser {
  id: string;
  email: string;
  created_at: string;
}

export interface Notification {
  id: string;
  type: "new_booking";
  title: string;
  message: string;
  read: boolean;
  created_at: string;
}
