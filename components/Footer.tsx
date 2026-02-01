export default function Footer() {
  return (
    <footer className="border-t border-neutral-200/70">
      <div className="mx-auto max-w-6xl px-4 py-10 text-sm text-neutral-600 flex flex-col md:flex-row gap-3 md:items-center md:justify-between">
        <p>© {new Date().getFullYear()} Ahmed — Portfolio</p>
        <p className="text-neutral-500">
          Built with Next.js + Supabase + AI Assistant
        </p>
      </div>
    </footer>
  );
}
