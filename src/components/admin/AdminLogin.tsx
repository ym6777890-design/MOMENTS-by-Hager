import * as React from "react";
import { Mail } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Form";

interface AdminLoginProps {
  onLogin: () => void;
}

export const AdminLogin: React.FC<AdminLoginProps> = ({ onLogin }) => {
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [error, setError] = React.useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    const { supabase } = await import("@/lib/supabase");
    if (!supabase) {
      setError("Supabase غير مُكوّن. يرجى إعداد بيانات الاعتماد.");
      return;
    }

    const { error: authError } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (authError) {
      setError(authError.message);
    } else {
      onLogin();
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-cream px-6">
      <div className="max-w-md w-full">
        <div className="text-center mb-10">
          <div className="flex items-center gap-2 justify-center text-champagne font-serif font-bold text-xl tracking-tight mb-4">
            <span className="text-cream">M</span>OMENTS
          </div>
          <h2 className="font-serif text-2xl font-bold text-warm-brown mb-2">
            لوحة التحكم
          </h2>
          <p className="text-dusty-rose/80">تسجيل الدخول للمسؤول</p>
        </div>

        <div className="bg-warm-brown p-8 rounded-2xl shadow-xl border border-champagne/20">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-cream mb-2">
                البريد الإلكتروني
              </label>
              <Input
                type="email"
                value={email}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                  setEmail(e.target.value)
                }
                className="bg-cream/10 border border-dusty-rose/30 text-cream placeholder-dusty-rose/40"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-cream mb-2">
                كلمة المرور
              </label>
              <Input
                type="password"
                value={password}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                  setPassword(e.target.value)
                }
                className="bg-cream/10 border border-dusty-rose/30 text-cream placeholder-dusty-rose/40"
              />
            </div>

            {error && (
              <div className="text-red-400 text-sm">
                <Mail className="w-4 h-4 mr-2" /> {error}
              </div>
            )}

            <Button
              type="submit"
              variant="gold"
              className="w-full"
              disabled={!email || !password}
            >
              دخول
            </Button>
          </form>
        </div>

        <p className="text-center text-dusty-rose/60 text-xs mt-6">
          للمسؤولين المخولين فقط
        </p>
      </div>
    </div>
  );
};
