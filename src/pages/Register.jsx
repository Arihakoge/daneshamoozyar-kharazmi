import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

export default function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      // ثبت نام کاربر جدید
      await base44.auth.register({ email, password });
      // بلافاصله لاگین هم می‌کنیم
      await base44.auth.loginViaEmailPassword(email, password);
      
      toast.success("حساب شما ساخته شد!");
      window.location.href = "/complete-profile"; // معمولاً بعد از ثبت نام باید پروفایل را تکمیل کنند
    } catch (error) {
      console.error(error);
      toast.error("خطا در ثبت نام. ممکن است این ایمیل قبلاً ثبت شده باشد.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-slate-900">
      <div className="clay-card p-8 w-full max-w-md">
        <h1 className="text-2xl font-bold text-white mb-6 text-center">ثبت نام در دانشیار</h1>
        <form onSubmit={handleRegister} className="space-y-4">
          <div>
            <label className="text-gray-300 text-sm mb-1 block">ایمیل</label>
            <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="clay-card text-white" required />
          </div>
          <div>
            <label className="text-gray-300 text-sm mb-1 block">رمز عبور</label>
            <Input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="clay-card text-white" required />
          </div>
          <Button type="submit" className="w-full bg-green-600 hover:bg-green-700 text-white" disabled={loading}>
            {loading ? "در حال ساخت حساب..." : "ثبت نام"}
          </Button>
        </form>
        <div className="mt-4 text-center">
           <p className="text-gray-400 text-sm">
            قبلاً ثبت نام کرده‌اید؟ <a href="/login" className="text-purple-400 hover:underline">وارد شوید</a>
          </p>
        </div>
      </div>
    </div>
  );
}