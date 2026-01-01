import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    console.log("🚀 شروع عملیات ورود...");

    try {
      // 1. تلاش برای لاگین
      console.log("در حال ارسال درخواست به سرور...");
      const response = await base44.auth.loginViaEmailPassword(email, password);
      console.log("✅ نتیجه لاگین:", response);

      // 2. ذخیره توکن (محض اطمینان، هرچند خود SDK معمولا انجام می‌دهد)
      if (response && response.access_token) {
        localStorage.setItem('base44_access_token', response.access_token);
      }

      alert("ورود موفقیت‌آمیز بود! در حال انتقال به داشبورد...");
      
      // 3. رفرش کامل صفحه برای اعمال تغییرات
      window.location.href = "/"; 

    } catch (error) {
      console.error("❌ خطای لاگین:", error);
      
      // نمایش پیام خطا به کاربر
      let errorMessage = "خطای ناشناخته";
      if (error.message) errorMessage = error.message;
      if (error?.response?.data?.message) errorMessage = error.response.data.message;

      alert(`خطا در ورود:\n${errorMessage}\n(لطفاً کنسول مرورگر F12 را برای جزئیات چک کنید)`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-slate-900">
      <div className="clay-card p-8 w-full max-w-md">
        <h1 className="text-2xl font-bold text-white mb-6 text-center">ورود به دانشیار (نسخه تست)</h1>
        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="text-gray-300 text-sm mb-1 block">ایمیل</label>
            <Input 
              type="email" 
              value={email} 
              onChange={(e) => setEmail(e.target.value)} 
              className="clay-card text-white" 
              required 
            />
          </div>
          <div>
            <label className="text-gray-300 text-sm mb-1 block">رمز عبور</label>
            <Input 
              type="password" 
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
              className="clay-card text-white" 
              required 
            />
          </div>
          <Button type="submit" className="w-full bg-purple-600 hover:bg-purple-700 text-white" disabled={loading}>
            {loading ? "در حال پردازش..." : "ورود"}
          </Button>
        </form>
      </div>
    </div>
  );
}