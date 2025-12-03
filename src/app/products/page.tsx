// ... existing code ... <creating new file>
import Image from "next/image";
import Link from "next/link";

const products = [
  { name: "PACK", img: "https://ext.same-assets.com/2789999107/2349618462.svg" },
  { name: "储能灭火装置", img: "https://ext.same-assets.com/2789999107/446715089.svg" },
  { name: "风电", img: "https://ext.same-assets.com/2789999107/1602980910.svg" },
  { name: "燃机", img: "https://ext.same-assets.com/2789999107/725442772.svg" },
  { name: "交通轨道", img: "https://ext.same-assets.com/2789999107/2643293135.svg" },
  { name: "解决方案", img: "https://ext.same-assets.com/2789999107/2432154531.svg" },
];

export default function ProductsPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <h1 className="text-2xl md:text-3xl font-bold">产品与服务</h1>
      <p className="mt-4 text-slate-700">覆盖储能、风电、交通轨道、燃机等领域，提供预警、灭火与系统集成解决方案。</p>
      <div className="mt-8 grid grid-cols-2 md:grid-cols-3 gap-6">
        {products.map((p) => (
          <Link key={p.name} href="#" className="group rounded-lg border bg-white shadow-sm hover:shadow-md transition overflow-hidden">
            <div className="p-6 h-40 flex items-center justify-center">
              <Image src={p.img} alt={p.name} width={96} height={96} className="w-16 h-16 object-contain" />
            </div>
            <div className="px-4 py-3 border-t text-center font-medium group-hover:text-brand">{p.name}</div>
          </Link>
        ))}
      </div>
    </div>
  );
}
// ... existing code ... <end of file>
