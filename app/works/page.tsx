import WorkCard from "@/components/WorkCard";
import { supabaseBrowser } from "@/lib/supabase/browser";
import { Sparkles } from "lucide-react";

export const dynamic = "force-dynamic";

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
  sort_order: number;
};

export default async function WorksPage() {
  const supabase = supabaseBrowser();
  const { data } = await supabase
    .from("portfolio_projects")
    .select("*")
    .order("is_featured", { ascending: false })
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: false });

  const projects = (data ?? []) as Project[];

  return (
    <div className="pb-20 pt-8 animate-fade-in">
      {/* رأس الصفحة بتصميم مخصص وفخم */}
      <div className="mb-16 text-center md:text-start relative">
        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 blur-[100px] -z-10 rounded-full pointer-events-none" />
        
        <div className="inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3 py-1 mb-6 backdrop-blur-sm">
          <Sparkles className="w-3.5 h-3.5 text-indigo-300" />
          <span className="text-xs font-medium text-indigo-200">معرض الأعمال الاحترافي</span>
        </div>
        
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-4">
          أعمال تدمج <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">الإبداع بالتقنية</span>
        </h1>
        <p className="text-slate-400 text-lg max-w-2xl leading-relaxed">
          مجموعة مختارة من المنصات، الهويات البصرية، والمشاريع التقنية التي قمت بتنفيذها. 
          كل مشروع هنا يروي قصة تحدي وحل مبتكر.
        </p>
      </div>

      {projects.length === 0 ? (
        <div className="flex min-h-[300px] flex-col items-center justify-center rounded-[2rem] border border-white/5 bg-white/5 p-8 text-center backdrop-blur-sm">
          <div className="mb-4 rounded-full bg-white/5 p-4">
            <Sparkles className="h-8 w-8 text-slate-500" />
          </div>
          <h3 className="text-lg font-semibold text-white">لا توجد مشاريع حتى الآن</h3>
          <p className="mt-2 text-sm text-slate-400">
            أضف بياناتك في جدول <b>portfolio_projects</b> في Supabase لتظهر هنا.
          </p>
        </div>
      ) : (
        <div className="grid gap-8 md:grid-cols-2">
          {projects.map((p) => (
            <WorkCard key={p.id} p={p} />
          ))}
        </div>
      )}
    </div>
  );
}