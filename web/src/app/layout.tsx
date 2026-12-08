import type { Metadata } from "next";
import type { ReactNode } from "react";
import { AntdRegistry } from "@ant-design/nextjs-registry";
import { Sidebar } from "@/components/sidebar";
import "./globals.css";

export const metadata: Metadata = {
  title: "Chan Chan · Tổng quan",
  description: "Giao diện quản trị Chan Chan",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="vi">
      <body><AntdRegistry><div className="workspace"><Sidebar />{children}</div></AntdRegistry></body>
    </html>
  );
}
