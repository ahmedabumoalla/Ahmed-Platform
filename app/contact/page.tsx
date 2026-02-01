"use client";

import { useState } from "react";
import SectionTitle from "@/components/SectionTitle";
import { cn } from "@/lib/utils";

export default function ContactPage() {
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState<string | null>(null);
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  async function submit() {
    setDone(null);
    setLoading(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error ?? "failed");
      setDone("تم الإرسال بنجاح ✅");
      setForm({ name: "", email: "", message: "" });
    } catch {
      setDone("تعذر الإرسال الآن. جرّب لاحقًا.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-2xl">
      <SectionTitle
        title="تواصل"
        subtitle="اكتب التفاصيل، والرسالة تنحفظ في قاعدة البيانات."
      />

      <div className="rounded-2xl border border-neutral-200 bg-white p-6 space-y-4">
        <input
          className="w-full h-11 px-3 rounded-xl border border-neutral-200 outline-none focus:ring-2 focus:ring-neutral-200"
          placeholder="الاسم"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <input
          className="w-full h-11 px-3 rounded-xl border border-neutral-200 outline-none focus:ring-2 focus:ring-neutral-200"
          placeholder="الإيميل"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />
        <textarea
          className="w-full min-h-[140px] p-3 rounded-xl border border-neutral-200 outline-none focus:ring-2 focus:ring-neutral-200"
          placeholder="وش تحتاج؟"
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
        />

        <button
          onClick={submit}
          disabled={loading}
          className={cn(
            "w-full h-11 rounded-xl text-sm transition",
            loading ? "bg-neutral-200 text-neutral-500" : "bg-black text-white hover:opacity-90"
          )}
        >
          {loading ? "جاري الإرسال..." : "إرسال"}
        </button>

        {done ? <p className="text-sm text-neutral-600">{done}</p> : null}
      </div>
    </div>
  );
}
