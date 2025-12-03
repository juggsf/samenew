// ... existing code ... <creating new file>
import Image from "next/image";

export default function AboutPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <h1 className="text-2xl md:text-3xl font-bold">关于我们</h1>
      <p className="mt-4 text-slate-700">
        南京和本机电设备科技有限公司是一家为全球能源安全提供解决方案和服务的产品生产商和系统供应商，专注于储能、风电、交通轨道和燃机等领域。
        我们致力于为客户提供一体化、全周期的综合发展方案。
      </p>

      <section className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { value: "10", label: "年发展历程" },
          { value: "150+", label: "专业团队" },
          { value: "200+", label: "合作伙伴" },
          { value: "32000+", label: "服务项目" },
        ].map((item, idx) => (
          <div key={idx} className="bg-white rounded-lg border p-5 text-center shadow-sm">
            <div className="text-3xl md:text-4xl font-bold text-brand">{item.value}</div>
            <div className="mt-1 text-xs md:text-sm text-slate-600">{item.label}</div>
          </div>
        ))}
      </section>

      <section className="mt-12">
        <h2 className="text-xl md:text-2xl font-semibold">发展历程</h2>
        <div className="mt-6 grid gap-4">
          {[
            { year: "2014", text: "公司成立，聚焦消防系统解决方案" },
            { year: "2016", text: "Extover、Firepro 等国际合作" },
            { year: "2020", text: "IHINEC 等行业合作伙伴深化" },
            { year: "2021", text: "与 CATL 深度合作，产品线拓展" },
            { year: "2023", text: "UL/NFPA/EN 等资质持续完善" },
            { year: "2024", text: "升级综合解决方案能力" },
          ].map((t, i) => (
            <div key={i} className="flex items-start gap-4">
              <div className="rounded-full bg-brand text-white w-10 h-10 flex items-center justify-center font-semibold">
                {t.year}
              </div>
              <div className="pt-1 text-slate-700">{t.text}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-12">
        <h2 className="text-xl md:text-2xl font-semibold">合作伙伴</h2>
        <div className="mt-6 grid grid-cols-3 md:grid-cols-6 gap-6">
          {[
            "https://ext.same-assets.com/2789999107/3082461456.svg",
            "https://ext.same-assets.com/2789999107/1610022632.svg",
            "https://ext.same-assets.com/2789999107/2160583970.svg",
            "https://ext.same-assets.com/2789999107/2804181706.svg",
            "https://ext.same-assets.com/2789999107/295336735.svg",
            "https://ext.same-assets.com/2789999107/3092392565.svg",
          ].map((src, i) => (
            <div key={i} className="rounded-lg border bg-white p-4 flex items-center justify-center">
              <Image src={src} alt="logo" width={80} height={80} className="w-16 h-16 object-contain" />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
// ... existing code ... <end of file>
