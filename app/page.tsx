import Link from "next/link";
import { ArrowLeft, Code2, Box, Palette, BarChart3, FileSpreadsheet } from "lucide-react";

export default function HomePage() {
  return (
    <div className="space-y-32 pb-20 animate-fade-in">
      
      {/* Hero Section: العنوان الرئيسي */}
      <section className="relative pt-20 text-center space-y-6">
        {/* إضاءة خلفية ناعمة */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-indigo-600/20 blur-[120px] rounded-full -z-10" />
        
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 text-indigo-300 text-xs font-medium backdrop-blur-md">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
          </span>
          متاح لاستلام مشاريع جديدة
        </div>

        <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white leading-tight heading-glow">
          أحوّل الأفكار المعقدة <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">
            إلى منصات رقمية ذكية
          </span>
        </h1>
        
        <p className="text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed">
          شريكك التقني الشامل. من تصميم الهوية والواجهات، مروراً بدراسات الجدوى، 
          وحتى بناء المنصات وبرمجة ملفات الإكسل المتقدمة.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-6">
          <Link
            href="/works"
            className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-white text-black font-bold text-sm hover:scale-105 transition duration-300 flex items-center justify-center gap-2 shadow-lg shadow-white/10"
          >
            تصفح أعمالي <ArrowLeft className="w-4 h-4" />
          </Link>
          <Link
            href="/services"
            className="w-full sm:w-auto px-8 py-4 rounded-2xl border border-white/10 bg-white/5 text-white font-medium text-sm hover:bg-white/10 transition duration-300 backdrop-blur-md"
          >
            طلب خدمة خاصة
          </Link>
        </div>
      </section>

      {/* Services Grid: شبكة الخدمات بتصميم البينتو */}
      <section className="container mx-auto px-4">
        <div className="flex items-end justify-between mb-10">
          <div>
            <h2 className="text-3xl font-bold text-white mb-2">مجالات الخبرة</h2>
            <p className="text-slate-400 text-sm">حلول متكاملة تضمن نجاح مشروعك</p>
          </div>
          <Link href="/services" className="text-sm text-indigo-400 hover:text-indigo-300 transition">
            عرض كل الخدمات ←
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1: المنصات (عريض) */}
          <div className="md:col-span-2 p-8 rounded-[2rem] glass-card group hover:border-indigo-500/30 transition duration-500 relative overflow-hidden">
             <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-600/10 blur-[80px] -z-10 group-hover:bg-indigo-600/20 transition" />
             
            <div className="w-14 h-14 rounded-2xl bg-indigo-500/20 flex items-center justify-center mb-6 border border-indigo-500/20">
              <Code2 className="w-7 h-7 text-indigo-400" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-3">تصميم وبناء المنصات</h3>
            <p className="text-slate-400 leading-relaxed text-base">
              تطوير كامل (Full-stack) باستخدام Next.js و Supabase. أبني لك منصة سريعة، 
              آمنة، وقابلة للتوسع، مع واجهة مستخدم (UI/UX) احترافية تضمن أفضل تجربة لعملائك.
            </p>
          </div>

          {/* Card 2: 3D */}
          <div className="p-8 rounded-[2rem] glass-card group hover:border-purple-500/30 transition duration-500">
            <div className="w-12 h-12 rounded-2xl bg-purple-500/20 flex items-center justify-center mb-6 border border-purple-500/20">
              <Box className="w-6 h-6 text-purple-400" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">تصميم 3D</h3>
            <p className="text-slate-400 text-sm">
              نماذج ثلاثية الأبعاد ومنتجات تفاعلية لعرض أفكارك بوضوح.
            </p>
          </div>

          {/* Card 3: الهوية */}
          <div className="p-8 rounded-[2rem] glass-card group hover:border-pink-500/30 transition duration-500">
            <div className="w-12 h-12 rounded-2xl bg-pink-500/20 flex items-center justify-center mb-6 border border-pink-500/20">
              <Palette className="w-6 h-6 text-pink-400" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">هويات ولوجوهات</h3>
            <p className="text-slate-400 text-sm">
              تصميم شعارات وأنظمة بصرية متكاملة ترسخ في ذهن العميل.
            </p>
          </div>

          {/* Card 4: دراسات الجدوى */}
          <div className="p-8 rounded-[2rem] glass-card group hover:border-emerald-500/30 transition duration-500">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 flex items-center justify-center mb-6 border border-emerald-500/20">
              <BarChart3 className="w-6 h-6 text-emerald-400" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">دراسات جدوى</h3>
            <p className="text-slate-400 text-sm">
              تحليل دقيق للسوق، التكاليف، ونموذج الربح لضمان النجاح.
            </p>
          </div>

          {/* Card 5: Excel */}
          <div className="p-8 rounded-[2rem] glass-card group hover:border-green-500/30 transition duration-500">
            <div className="w-12 h-12 rounded-2xl bg-green-500/20 flex items-center justify-center mb-6 border border-green-500/20">
              <FileSpreadsheet className="w-6 h-6 text-green-400" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Excel ذكي</h3>
            <p className="text-slate-400 text-sm">
              برمجة شيتات معقدة، لوحات تحكم، وأتمتة العمليات اليومية.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}