import SectionTitle from "@/components/SectionTitle";

export default function AboutPage() {
  return (
    <div className="max-w-3xl">
      <SectionTitle title="عنّي" subtitle="نبذة بسيطة وواضحة." />
      <div className="rounded-2xl border border-neutral-200 bg-white p-6 text-sm md:text-base text-neutral-700 leading-relaxed">
        أنا مطوّر ومصمّم منصات أركز على بناء تجارب واضحة وسريعة وتخدم الهدف التجاري فعليًا،
        أشتغل على تصميم واجهات ومنتجات رقمية وربطها بقواعد البيانات، وأبني هويات بصرية تساعد
        المشروع يطلع بشكل احترافي، وأقدّم دراسات جدوى وملفات Excel ذكية تدعم القرار وتختصر الوقت.
      </div>
    </div>
  );
}
