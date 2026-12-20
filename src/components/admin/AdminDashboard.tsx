import * as React from "react";
import { LogOut, Phone, Edit, ChevronUp } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import {
  fetchBookings,
  updateBookingStatus,
  subscribeToNewBookings,
} from "@/lib/bookings";
import type { BookingRequest } from "@/types";
import { BOOKING_STATUSES } from "@/lib/constants";

export const AdminDashboard = () => {
  const [bookings, setBookings] = React.useState<BookingRequest[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [expandedId, setExpandedId] = React.useState<string | null>(null);
  const [newNotifications, setNewNotifications] = React.useState(0);

  React.useEffect(() => {
    let mounted = true;

    const loadBookings = async () => {
      try {
        const data = await fetchBookings();
        if (mounted) setBookings(data);
      } catch (err) {
        console.error(err);
      } finally {
        if (mounted) setLoading(false);
      }
    };

    loadBookings();

    const initRealtime = async () => {
      const { unsubscribe } = await subscribeToNewBookings(() => {
        setNewNotifications((prev) => prev + 1);
        loadBookings();
      });
      return () => unsubscribe();
    };

    const cleanup = initRealtime();

    return () => {
      mounted = false;
      cleanup.then((c) => c());
    };
  }, []);

  const handleStatusChange = async (id: string, status: string) => {
    try {
      await updateBookingStatus(id, status as any);
      setBookings((prev) =>
        prev.map((b) =>
          b.id === id ? { ...b, status: status as any } : b,
        ),
      );
    } catch (err) {
      console.error(err);
    }
  };

  const handleWhatsApp = (phone: string, name: string) => {
    const msg = `مرحباً ${name}، شكراً لتواصلك مع MOMENTS by Hager`;
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(msg)}`, "_blank");
  };

  return (
    <div className="min-h-screen bg-cream text-warm-brown">
      <nav className="border-b border-dusty-rose bg-cream/90 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-champagne font-serif font-bold text-xl">M</span>
            <span className="font-serif font-bold text-xl text-warm-brown">OMENTS</span>
          </div>
          <div className="flex items-center gap-6">
            <span className="text-sm font-medium">
              {newNotifications > 0 ? `إشعار جديد: ${newNotifications}` : "جميع الطلبات"}
            </span>
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                window.location.reload();
              }}
            >
              <LogOut className="w-4 h-4 mr-2" /> تسجيل الخروج
            </Button>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="mb-8 flex flex-col md:flex-row justify-between items-end gap-4">
          <div>
            <h1 className="font-serif text-3xl font-bold mb-2">طلبات الحجز</h1>
            <p className="text-dusty-rose/80 text-sm">
              إدارة طلبات الحجز وحالة العملاء
            </p>
          </div>
          <div className="flex gap-3">
            <Badge variant="gold">{bookings.length} طلب</Badge>
          </div>
        </div>

        {loading ? (
          <div className="text-center py-20 text-dusty-rose/60">
            جاري التحميل...
          </div>
        ) : bookings.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-dusty-rose/60">لا توجد طلبات حجز</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full border-collapse border border-dusty-rose">
              <thead>
                <tr className="bg-champagne/10 border-b border-dusty-rose">
                  <th className="text-left p-4 text-sm font-semibold text-warm-brown/80">
                    العميل
                  </th>
                  <th className="text-left p-4 text-sm font-semibold text-warm-brown/80">
                    المناسبة
                  </th>
                  <th className="text-left p-4 text-sm font-semibold text-warm-brown/80">
                    التاريخ
                  </th>
                  <th className="text-left p-4 text-sm font-semibold text-warm-brown/80">
                    الحالة
                  </th>
                  <th className="text-left p-4 text-sm font-semibold text-warm-brown/80">
                    الإجراءات
                  </th>
                </tr>
              </thead>
              <tbody>
                {bookings.map((booking) => (
                  <tr
                    key={booking.id}
                    className="border-b border-dusty-rose/30 hover:bg-dusty-rose/10 transition-colors group"
                  >
                    <td className="p-4 text-sm font-medium">
                      {booking.customer_name}
                    </td>
                    <td className="p-4 text-sm">{booking.occasion_type}</td>
                    <td className="p-4 text-sm">{booking.event_date}</td>
                    <td className="p-4 text-sm">
                      <Badge
                        variant={
                          booking.status === "confirmed"
                            ? "gold"
                            : booking.status === "completed"
                              ? "default"
                              : "cream"
                        }
                      >
                        {BOOKING_STATUSES.find(
                          (s) => s.value === booking.status,
                        )?.labelAr || booking.status}
                      </Badge>
                    </td>
                    <td className="p-4">
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleWhatsApp(booking.phone, booking.customer_name)}
                          className="px-3 py-1 bg-champagne text-warm-brown rounded-full text-xs font-medium hover:bg-deep-gold transition-colors"
                        >
                          <Phone className="w-3 h-3 mr-1" /> واتساب
                        </button>
                        <button
                          onClick={() =>
                            setExpandedId(expandedId === booking.id ? null : booking.id)
                          }
                          className="px-3 py-1 text-dusty-rose/60 hover:text-champagne transition-colors"
                        >
                          {expandedId === booking.id ? (
                            <ChevronUp className="w-4 h-4" />
                          ) : (
                            <Edit className="w-4 h-4" />
                          )}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {expandedId && (
          <div className="mt-8 bg-dusty-rose/10 border border-dusty-rose/20 rounded-xl p-6">
            {renderBookingDetails(expandedId, bookings, handleStatusChange, BOOKING_STATUSES)}
          </div>
        )}
      </div>
    </div>
  );
};

function renderBookingDetails(
  id: string,
  bookings: BookingRequest[],
  handleStatusChange: (id: string, status: string) => Promise<void>,
  statuses: typeof BOOKING_STATUSES,
) {
  const booking = bookings.find((b) => b.id === id);
  if (!booking) return null;

  return (
    <div className="grid md:grid-cols-2 gap-6">
      <div>
        <p className="text-sm text-dusty-rose/80 mb-1">الاسم</p>
        <p className="font-medium">{booking.customer_name}</p>
        <p className="text-sm text-dusty-rose/80 mb-1 mt-4">الهاتف</p>
        <p className="font-medium">{booking.phone}</p>
        <p className="text-sm text-dusty-rose/80 mb-1 mt-4">الموقع</p>
        <p className="font-medium">{booking.location}</p>
      </div>
      <div>
        <p className="text-sm text-dusty-rose/80 mb-1">المناسبة</p>
        <p className="font-medium">{booking.occasion_type}</p>
        <p className="text-sm text-dusty-rose/80 mb-1 mt-4">التاريخ</p>
        <p className="font-medium">{booking.event_date}</p>
        <p className="text-sm text-dusty-rose/80 mb-1 mt-4">التفاصيل الإضافية</p>
        <p className="font-medium">{booking.additional_details || "—"}</p>
      </div>
      <div className="md:col-span-2 mt-6">
        <p className="text-sm text-dusty-rose/80 mb-2 font-medium">
          تحديث الحالة
        </p>
        <div className="flex flex-wrap gap-2">
          {statuses.map((s) => (
            <button
              key={s.value}
              onClick={() => handleStatusChange(booking.id, s.value)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                booking.status === s.value
                  ? "bg-warm-brown text-cream"
                  : "bg-cream border border-dusty-rose text-warm-brown hover:bg-warm-brown hover:text-cream"
              }`}
            >
              {s.labelAr}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
