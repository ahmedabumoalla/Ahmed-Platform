import Link from "next/link";
import Image from "next/image"; // استيراد مكون الصور من Next.js

const nav = [
  { href: "/", label: "الرئيسية" },
  { href: "/works", label: "أعمالي" },
  { href: "/services", label: "الخدمات" },
  { href: "/about", label: "عنّي" },
];

export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-6 px-4">
      <div className="w-full max-w-4xl rounded-2xl border border-white/10 bg-black/60 backdrop-blur-md shadow-2xl shadow-black/20 flex items-center justify-between px-6 py-3">
        
        <Link href="/" className="flex items-center gap-3 hover:opacity-80 transition">
          {/* هنا تم استبدال الأيقونة بصورتك */}
          <div className="relative w-8 h-8 rounded-lg overflow-hidden">
            <Image 
              src="/logo.png"   // تأكد أن اسم الملف في public هو logo.png
              alt="Logo"
              fill
              className="object-contain" // لضمان ظهور الشعار كاملاً دون قص
            />
          </div>
          <span className="font-bold tracking-wide text-white text-lg">Ahmed</span>
        </Link>

        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300">
          {nav.map((i) => (
            <Link 
              key={i.href} 
              href={i.href} 
              className="hover:text-white transition duration-300 hover:scale-105"
            >
              {i.label}
            </Link>
          ))}
        </nav>

        <Link
          href="/contact"
          className="text-xs font-bold px-5 py-2.5 rounded-xl bg-white text-black hover:bg-indigo-50 transition shadow-lg shadow-white/5"
        >
          تواصل معي
        </Link>
      </div>
    </header>
  );
}