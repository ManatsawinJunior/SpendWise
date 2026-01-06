"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  ReceiptText,
  AlarmClockCheck,
  Settings,
  CircleDollarSign,
  LogOut
} from "lucide-react";
import path from "path";

import { menuItems } from "@/types";

export default function Sidenvbar() {
  const pathname = usePathname();

  const menuItems: menuItems[] = [
    { name: "Overview", href: "/", icon: <LayoutDashboard size={16} /> },
    {
      name: "Transactions",
      href: "/transactions",
      icon: <ReceiptText size={16} />,
    },
    {
      name: "Reminders",
      href: "/reminders",
      icon: <AlarmClockCheck size={16} />,
    },
    { name: "Settings", href: "/settings", icon: <Settings size={16} /> },
    { name: "Logout", href: "/layoutlist", icon: <LogOut size={16} /> }
  ];

  return (
    <aside className="w-64 h-screen bg-white border-none flex flex-col">
      <div className="p-5 item-center border-b mb-4">
        <h1 className="text-xl font-bold text-blue-600 flex flex-row items-center gap-2">
          <CircleDollarSign /> Monthly App
        </h1>
      </div>

      <nav className="">
        <ul className="flex-1">
          {menuItems.map((item) => {
            const isActive = pathname === item.href;

            return (
              <li key={item.name}>
                <Link
                  href={item.href}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                    isActive
                      ? "bg-blue-50 text-blue-600 font-medium"
                      : "text-gray-600 hover:bg-gray-100"
                  }`}
                >
                  {item.icon}
                  {item.name}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="p-4 border-t">
        <p className="text-xs text-gray-400 text-center">v 1.0.0 by บ๊วด</p>
      </div>
    </aside>
  );
}
