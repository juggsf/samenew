import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import ClientBody from "./ClientBody";
import Script from "next/script";
import Link from "next/link";
import Image from "next/image";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "南京和本机电设备科技有限公司",
  description: "为全球能源安全提供解决方案与服务",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" className={`${geistSans.variable} ${geistMono.variable}`}>
      <head>
        <Script
          crossOrigin="anonymous"
          src="//unpkg.com/same-runtime/dist/index.global.js"
        />
      </head>
      <body suppressHydrationWarning className="antialiased">
        <div className="min-h-dvh flex flex-col">
          <header className="bg-white border-b">
            <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
              <Link href="/" className="flex items-center gap-3">
                <Image
                  src="https://omo-oss-image.thefastimg.com/portal-saas/pg2024062819111829417/cms/image/e0e75cd8-52f7-4a49-9307-cf68adcf264b.png"
                  alt="和本机电"
                  width={160}
                  height={40}
                  priority
                />
              </Link>
              <nav className="flex items-center gap-6 text-[15px] font-medium text-slate-700">
                <Link href="/">首页</Link>
                <Link href="/about">关于我们</Link>
                <Link href="/products">产品与服务</Link>
                <Link href="/contact">联系我们</Link>
              </nav>
            </div>
          </header>
          <ClientBody>
            <main className="flex-1">{children}</main>
          </ClientBody>
          <footer className="bg-[#f5f6f7] text-slate-700 mt-16">
            <div className="max-w-6xl mx-auto px-4 py-8 grid md:grid-cols-3 gap-6">
              <div>
                <h3 className="text-lg font-semibold mb-3">联系方式</h3>
                <p>电话：<a className="hover:text-brand" href="tel:025-85713119">025-85713119</a></p>
                <p>邮箱：<a className="hover:text-brand" href="mailto:sales@heben-eng.com">sales@heben-eng.com</a></p>
                <p>客服：<a className="hover:text-brand" href="tel:4006608828">400 660 8828</a></p>
              </div>
              <div className="md:col-span-2">
                <p className="text-sm">
                  Copyright © 2024 南京和本机电设备科技有限公司
                  <span className="mx-2">|</span>
                  <a className="hover:text-brand" target="_blank" href="https://beian.miit.gov.cn" rel="noreferrer">ICP2023002142-1</a>
                </p>
              </div>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
