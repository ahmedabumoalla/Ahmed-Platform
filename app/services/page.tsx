import SectionTitle from "@/components/SectionTitle";

const services = [
  {
    title: "تصميم منصات",
    desc: "تصميم واجهات وتجربة مستخدم + هيكلة صفحات + جاهزية للتطوير.",
  },
  {
    title: "تصميم شعار / لوجو",
    desc: "شعار واضح وقابل للاستخدام + نسخ متعددة + ملفات تسليم منظمة.",
  },
  {
    title: "تصميم منتجات 3D",
    desc: "Mockups و نماذج عرض للمنتج تساعد في التسويق والإقناع.",
  },
  {
    title: "تصميم هويات بصرية",
    desc: "ألوان وخطوط ونبرة صور + UI Kit + دليل هوية مختصر.",
  },
  {
    title: "دراسات جدوى",
    desc: "تحليل سوق + منافسين + نموذج ربح + تكلفة وتشغيل + خطة نمو.",
  },
  {
    title: "Excel ذكي",
    desc: "نماذج مالية وتشغيلية + لوحات تحكم + قواعد تحقق + أتمتة.",
  },
];

export default function ServicesPage() {
  return (
    <div>
      <SectionTitle
        title="الخدمات"
        subtitle="اختر الخدمة اللي تحتاجها — وإذا ما لقيت، اكتب للمساعد وهو يوجهك."
      />

      <div className="grid md:grid-cols-2 gap-4">
        {services.map((s) => (
          <div key={s.title} className="rounded-2xl border border-neutral-200 bg-white p-5">
            <h3 className="font-semibold">{s.title}</h3>
            <p className="mt-2 text-sm text-neutral-600">{s.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
