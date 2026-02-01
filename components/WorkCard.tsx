import Link from "next/link";
import { ArrowUpRight, Github, Layers } from "lucide-react";

type Project = {
  id: string;
  title: string;
  category: string;
  description: string;
  tags: string[];
  cover_url: string | null;
  demo_url: string | null;
  repo_url: string | null;
  is_featured: boolean;
};

export default function WorkCard({ p }: { p: Project }) {
  return (
    <div className="group relative flex flex-col overflow-hidden rounded-[2rem] border border-white/5 bg-white/5 transition-all duration-500 hover:-translate-y-2 hover:border-indigo-500/30 hover:shadow-2xl hover:shadow-indigo-500/20">
      
      {/* تأثير إضاءة خلفية عند الهوفر */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-transparent via-transparent to-indigo-900/10 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

      {/* قسم الصورة */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-950/50">
        {p.cover_url ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={p.cover_url}
            alt={p.title}
            className="h-full w-full object-cover transition-transform duration-700 will-change-transform group-hover:scale-110"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-3 text-slate-600">
            <Layers className="h-10 w-10 opacity-20" />
            <span className="text-xs font-mono uppercase tracking-widest opacity-50">No Preview</span>
          </div>
        )}

        {/* التاج الخاص بالتصنيف (Category Badge) */}
        <div className="absolute left-4 top-4">
          <span className="flex items-center gap-2 rounded-full border border-white/10 bg-black/40 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-md transition-colors group-hover:border-indigo-500/30 group-hover:bg-indigo-500/20">
            <span className="h-1.5 w-1.5 rounded-full bg-indigo-400 shadow-[0_0_8px_rgba(129,140,248,0.8)]"></span>
            {p.category}
          </span>
        </div>
      </div>

      {/* قسم المحتوى */}
      <div className="flex flex-1 flex-col p-6 md:p-8">
        <div className="mb-4">
          <h3 className="text-2xl font-bold text-white transition-colors group-hover:text-indigo-200">
            {p.title}
          </h3>
          <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-slate-400">
            {p.description}
          </p>
        </div>

        {/* التاقات (Tags) */}
        <div className="mb-8 flex flex-wrap gap-2">
          {p.tags?.slice(0, 4).map((t) => (
            <span
              key={t}
              className="rounded-lg bg-white/5 px-2.5 py-1 text-[10px] font-medium text-slate-300 transition-colors hover:bg-white/10"
            >
              #{t}
            </span>
          ))}
        </div>

        {/* الأزرار (Actions) */}
        <div className="mt-auto flex items-center gap-4 pt-6 border-t border-white/5">
          {p.demo_url && (
            <Link
              href={p.demo_url}
              target="_blank"
              className="flex items-center gap-2 text-sm font-bold text-white transition-all hover:text-indigo-400 hover:gap-3"
            >
              مشاهدة المشروع <ArrowUpRight className="h-4 w-4" />
            </Link>
          )}
          
          {p.repo_url && (
            <Link
              href={p.repo_url}
              target="_blank"
              className="ml-auto rounded-full p-2 text-slate-400 transition-all hover:bg-white/10 hover:text-white"
              title="View Code"
            >
              <Github className="h-5 w-5" />
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}