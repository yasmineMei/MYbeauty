"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import Sidebar from "../components/sidebar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [activeNav, setActiveNav] = useState("Tableau de bord");
  const pathname = usePathname();

  // Si l'utilisateur est sur la page /login, on masque la Sidebar
  const isLoginPage = pathname === "/login";

  if (isLoginPage) {
    return <div className="min-h-screen bg-[#fcf8f8]">{children}</div>;
  }

  return (
    <div className="min-h-screen bg-[#fcf8f8] flex font-sans text-gray-700">
      <Sidebar activeNav={activeNav} setActiveNav={setActiveNav} />
      <div className="flex-1 overflow-y-auto">
        {children}
      </div>
    </div>
  );
}