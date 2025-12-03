"use client";

import Link from "next/link";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export default function ContactPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <h1 className="text-2xl md:text-3xl font-bold">联系我们</h1>
      <div className="mt-6 grid md:grid-cols-2 gap-8">
        <div>
          <div className="space-y-2 text-slate-700">
            <p>电话：<Link href="tel:025-85713119" className="text-brand">025-85713119</Link></p>
            <p>客服：<Link href="tel:4006608828" className="text-brand">400 660 8828</Link></p>
            <p>邮箱：<Link href="mailto:sales@heben-eng.com" className="text-brand">sales@heben-eng.com</Link></p>
            <p>地址：南京市雨花台区（示例）</p>
          </div>
        </div>
        <form
          className="bg-white rounded-lg border p-6 space-y-4"
          onSubmit={(e) => {
            e.preventDefault();
            const form = e.currentTarget as HTMLFormElement;
            const fd = new FormData(form);
            const name = String(fd.get("name") || "");
            const phone = String(fd.get("phone") || "");
            const email = String(fd.get("email") || "");
            const message = String(fd.get("message") || "");
            const body = encodeURIComponent(`姓名：${name}\n电话：${phone}\n邮箱：${email}\n留言：${message}`);
            window.location.href = `mailto:sales@heben-eng.com?subject=网站联系&body=${body}`;
          }}
        >
          <div>
            <label className="text-sm text-slate-600">姓名</label>
            <Input name="name" placeholder="请输入姓名" />
          </div>
          <div>
            <label className="text-sm text-slate-600">电话</label>
            <Input name="phone" placeholder="请输入电话" />
          </div>
          <div>
            <label className="text-sm text-slate-600">邮箱</label>
            <Input name="email" type="email" placeholder="请输入邮箱" />
          </div>
          <div>
            <label className="text-sm text-slate-600">留言</label>
            <Textarea name="message" placeholder="请输入留言" rows={4} />
          </div>
          <button className="w-full bg-brand text-white rounded-md h-10">发送到邮箱</button>
        </form>
      </div>
    </div>
  );
}
