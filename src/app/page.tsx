import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <section className="relative rounded-xl overflow-hidden">
        <Image
          src="https://omo-oss-image.thefastimg.com/portal-saas/pg2024062819111829417/cms/image/22f495b4-9ff5-476e-9adc-c891bee3f938.jpg"
          alt="首页横幅"
          width={1600}
          height={600}
          className="w-full h-[300px] md:h-[420px] object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/35" />
        <div className="absolute inset-0 flex items-center justify-center text-center text-white px-4">
          <div>
            <h1 className="text-2xl md:text-4xl font-bold">为全球能源安全提供解决方案和服务</h1>
            <p className="mt-3 text-sm md:text-base opacity-90">专注储能、风电、交通轨道和燃机等领域</p>
          </div>
        </div>
      </section>

      <section className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { value: "10", label: "年行业经验" },
          { value: "150+", label: "核心员工" },
          { value: "200+", label: "合作伙伴" },
          { value: "32000+", label: "项目总量" },
        ].map((item, idx) => (
          <div key={idx} className="bg-white rounded-lg border p-5 text-center shadow-sm">
            <div className="text-3xl md:text-4xl font-bold text-brand">{item.value}</div>
            <div className="mt-1 text-xs md:text-sm text-slate-600">{item.label}</div>
          </div>
        ))}
      </section>

      <section className="mt-12">
        <h2 className="text-xl md:text-2xl font-semibold">产品与服务</h2>
        <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { name: "PACK", href: "/products", img: "https://ext.same-assets.com/2789999107/2349618462.svg" },
            { name: "储能灭火装置", href: "/products", img: "https://ext.same-assets.com/2789999107/446715089.svg" },
            { name: "风电", href: "/products", img: "https://ext.same-assets.com/2789999107/1602980910.svg" },
            { name: "燃机", href: "/products", img: "https://ext.same-assets.com/2789999107/725442772.svg" },
          ].map((p) => (
            <Link
              key={p.name}
              href={p.href}
              className="group block rounded-lg border overflow-hidden bg-white shadow-sm hover:shadow-md transition"
            >
              <div className="p-4 flex items-center justify-center h-32">
                <Image src={p.img} alt={p.name} width={96} height={96} className="w-16 h-16 object-contain" />
              </div>
              <div className="px-4 py-3 border-t text-center font-medium group-hover:text-brand">{p.name}</div>
            </Link>
          ))}
        </div>
      </section>

      <section className="mt-12">
        <h2 className="text-xl md:text-2xl font-semibold">合作伙伴与资质</h2>
        <div className="mt-6 grid grid-cols-3 md:grid-cols-6 gap-6">
          {[
            "https://ext.same-assets.com/2789999107/839604807.svg",
            "https://ext.same-assets.com/2789999107/3540897276.svg",
            "https://ext.same-assets.com/2789999107/1493206098.svg",
            "https://ext.same-assets.com/2789999107/3108167991.svg",
            "https://ext.same-assets.com/2789999107/823581275.svg",
            "https://ext.same-assets.com/2789999107/2473114538.svg",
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
