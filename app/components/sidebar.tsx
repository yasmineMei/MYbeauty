"use client";

import Link from "next/link";

interface SidebarProps {
  activeNav: string;
  setActiveNav: (nav: string) => void;
}

export default function Sidebar({ activeNav, setActiveNav }: SidebarProps) {
  const sidebarLinks = [
    { label: "Tableau de bord", icon: "📊" },
    { label: "Mes Rendez-vous", icon: "📅" },
    { label: "Gestion des Stylistes", icon: "✂️" },
    { label: "Catalogue & Services", icon: "💄" },
    { label: "Mon Profil Salon", icon: "👤" },
    { label: "Sécurité & Mot de passe", icon: "🔒" },
  ];

  return (
    <aside className="w-64 bg-white border-r border-pink-100 flex flex-col justify-between py-8 px-6 flex-shrink-0 min-h-screen font-sans">
      <div className="space-y-8">
        
        {/* Logo MYbeauty */}
        <div className="flex items-center justify-start px-2">
          <Link href="/">
            <img 
              src="/logomybeauty.png" 
              alt="Logo MYbeauty" 
              className="h-16 w-auto object-contain"
            />
          </Link>
        </div>

        {/* Profil */}
        <div className="flex items-center gap-3 bg-pink-50/50 p-3 rounded-2xl border border-pink-100/60">
          <img 
            src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80" 
            alt="Avatar" 
            className="w-10 h-10 rounded-full object-cover border border-pink-200"
          />
          <div className="overflow-hidden">
            <h4 className="text-xs font-bold text-gray-900 truncate">Grace Smith</h4>
            <p className="text-[10px] text-pink-600 font-medium truncate">Styliste Principal</p>
          </div>
        </div>

        {/* Liens de navigation */}
        <nav className="space-y-1.5">
          {sidebarLinks.map((link) => {
            const isActive = activeNav === link.label;
            return (
              <button
                key={link.label}
                type="button"
                onClick={() => setActiveNav(link.label)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-xs tracking-wide transition-all ${
                  isActive
                    ? "bg-pink-600 text-white font-bold shadow-md shadow-pink-200"
                    : "text-gray-500 hover:text-pink-600 hover:bg-pink-50/50 font-medium"
                }`}
              >
                <span className="text-sm">{link.icon}</span>
                <span className="truncate">{link.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Retour vers le site */}
      <div className="pt-6 border-t border-gray-100">
        <Link 
          href="/" 
          className="flex items-center gap-2 text-xs font-medium text-gray-400 hover:text-pink-600 transition-colors"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
          </svg>
          <span>Retourner au site</span>
        </Link>
      </div>
    </aside>
  );
}