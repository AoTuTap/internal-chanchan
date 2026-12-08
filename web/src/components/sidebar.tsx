"use client";

import {
  BarChartOutlined, DashboardOutlined, EditOutlined, ShareAltOutlined, ShopOutlined, WalletOutlined,
} from "@ant-design/icons";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navigation = [
  { href: "/", label: "Tổng quan", icon: DashboardOutlined },
  { href: "/finance", label: "Tài chính", icon: WalletOutlined },
  { href: "/sales", label: "Bán hàng", icon: ShopOutlined },
  { href: "/reports", label: "Báo cáo", icon: BarChartOutlined },
  { href: "/social", label: "Mạng xã hội", icon: ShareAltOutlined },
  { href: "/design", label: "Thiết kế", icon: EditOutlined },
];

export function Sidebar() {
  const pathname = usePathname();
  return (
    <aside className="sidebar">
      <Link href="/" className="brand"><span className="brand-mark" aria-hidden="true" />Chan Chan</Link>
      <nav aria-label="Điều hướng chính">
        {navigation.map(({ href, label, icon: Icon }) => (
          <Link key={href} href={href} className={pathname === href ? "nav-item active" : "nav-item"}
            aria-current={pathname === href ? "page" : undefined}>
            <Icon aria-hidden="true" />{label}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
