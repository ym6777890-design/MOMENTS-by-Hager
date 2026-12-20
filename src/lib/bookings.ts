import { supabase } from "@/lib/supabase";
import type { BookingRequest } from "@/types";

export async function sendBookingRequest(data: {
  name: string;
  phone: string;
  occasion: string;
  date: string;
  location: string;
  style: string;
  details: string;
}): Promise<void> {
  if (!supabase) {
    console.warn("Supabase not configured. Booking request simulated.");
    console.log("Booking data:", data);
    return;
  }

  const { error } = await supabase.from("booking_requests").insert([
    {
      customer_name: data.name,
      phone: data.phone,
      occasion_type: data.occasion,
      event_date: data.date,
      location: data.location,
      preferred_style: data.style,
      additional_details: data.details,
      status: "new",
    },
  ]);

  if (error) {
    throw new Error(error.message);
  }
}

export async function fetchBookings(): Promise<BookingRequest[]> {
  if (!supabase) {
    console.warn("Supabase not configured. Returning empty bookings.");
    return [];
  }

  const { data, error } = await supabase
    .from("booking_requests")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    throw new Error(error.message);
  }

  return (data || []) as BookingRequest[];
}

export async function updateBookingStatus(
  id: string,
  status: "new" | "contacted" | "confirmed" | "rejected" | "completed",
): Promise<void> {
  if (!supabase) {
    console.warn("Supabase not configured. Status update simulated.");
    return;
  }

  const { error } = await supabase
    .from("booking_requests")
    .update({ status, updated_at: new Date().toISOString() })
    .eq("id", id);

  if (error) {
    throw new Error(error.message);
  }
}

export async function subscribeToNewBookings(
  callback: (payload: BookingRequest) => void,
): Promise<{ unsubscribe: () => void }> {
  if (!supabase) {
    return { unsubscribe: () => {} };
  }

  const channel = supabase
    .channel("new-bookings")
    .on(
      "postgres_changes",
      {
        event: "INSERT",
        schema: "public",
        table: "booking_requests",
      },
      (payload: any) => {
        callback(payload.new as BookingRequest);
      },
    )
    .subscribe();

  return {
    unsubscribe: () => {
      supabase?.removeChannel(channel);
    },
  };
}
