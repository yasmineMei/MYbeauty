"use client";

import { useState } from "react";

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState("CONFIRMÉS");
  const [activeNav] = useState("Mes Rendez-vous");

  // Cartes de statistiques traduites
  const stats = [
    { id: 1, count: 5, label: "Aujourd'hui", icon: "📅", active: false },
    { id: 2, count: 10, label: "Cette semaine", icon: "🗓️", active: true },
    { id: 3, count: 15, label: "À venir", icon: "🕒", active: false },
    { id: 4, count: 5, label: "Récents", icon: "➕", active: false },
    { id: 5, count: 2, label: "En attente", icon: "⏳", active: false },
  ];

  // Données des rendez-vous en français
  const appointments = [
    {
      date: "06 Juillet 2026",
      stylist: "Grace Smith",
      service: "Box Braids (Knotless)",
      client: "Marc Lambert",
      number: "06 12 34 56 78",
      voucher: "MYB-8952",
      status: "Confirmé",
    },
    {
      date: "06 Juillet 2026",
      stylist: "Michel Angelo",
      service: "Soin Visage Éclat",
      client: "Léa Martin",
      number: "06 98 76 54 32",
      voucher: "MYB-4710",
      status: "Confirmé",
    },
    {
      date: "07 Juillet 2026",
      stylist: "Grace Smith",
      service: "Nattes Collées Graphiques",
      client: "Sarah Connor",
      number: "07 11 22 33 44",
      voucher: "MYB-1209",
      status: "Confirmé",
    },
  ];

  // Équipe des stylistes
  const stylists = [
    { name: "Samantha", role: "Spécialiste Soins", avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80" },
    { name: "Jean Martin", role: "Expert Tresses", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80" },
    { name: "Angèle", role: "Coiffure & Visage", avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80" },
    { name: "Michel Angelo", role: "Massages", avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80" },
  ];

  return (
    <main className="p-8 space-y-8">
      
      {/* En-tête supérieur (Topbar) */}
      <header className="flex justify-between items-center bg-white px-8 py-4 rounded-3xl shadow-sm border border-pink-100">
        <div className="text-xs font-semibold text-gray-400">
          Espace d'administration / <span className="text-pink-600 font-bold">{activeNav}</span>
        </div>
        
        <div className="flex items-center gap-6">
          <button className="flex items-center gap-2 text-xs font-semibold text-gray-500 hover:text-pink-600 transition-colors">
            ✏️ Modifier la page du salon
          </button>
          <div className="flex items-center gap-2 text-xs font-bold text-gray-800">
            💈 Salon MYbeauty
          </div>
          <div className="flex items-center gap-3 border-l pl-6 border-pink-100">
            <button className="text-gray-400 hover:text-pink-600 transition-colors">✉️</button>
            <button className="text-gray-400 hover:text-pink-600 transition-colors">🔔</button>
          </div>
        </div>
      </header>

      {/* Bloc des 5 cartes de statistiques */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {stats.map((stat) => (
          <div
            key={stat.id}
            className={`rounded-3xl p-5 flex flex-col items-center justify-center text-center transition-all border ${
              stat.active
                ? "bg-pink-600 text-white border-pink-600 shadow-lg shadow-pink-200 scale-105"
                : "bg-white text-gray-800 border-pink-100/60 hover:border-pink-300"
            }`}
          >
            <div className={`w-8 h-8 rounded-full flex items-center justify-center mb-3 text-sm ${stat.active ? "bg-white/20" : "bg-pink-50 text-pink-600"}`}>
              {stat.icon}
            </div>
            <span className="text-2xl font-black leading-none mb-1">{stat.count}</span>
            <span className={`text-[11px] font-medium ${stat.active ? "text-pink-100" : "text-gray-400"}`}>
              {stat.label}
            </span>
          </div>
        ))}
      </section>

      {/* Tableau des rendez-vous et onglets de statut */}
      <section className="bg-white rounded-3xl p-6 shadow-sm border border-pink-100 space-y-6">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 border-b border-gray-100 pb-5">
          
          {/* Filtres par dates */}
          <div className="flex flex-wrap items-center gap-3">
            <select className="bg-gray-50 border border-gray-200 text-gray-600 rounded-xl px-4 py-2 text-xs font-semibold focus:outline-none focus:border-pink-300">
              <option>Date de début</option>
            </select>
            <select className="bg-gray-50 border border-gray-200 text-gray-600 rounded-xl px-4 py-2 text-xs font-semibold focus:outline-none focus:border-pink-300">
              <option>Date de fin</option>
            </select>
            <select className="bg-gray-50 border border-gray-200 text-gray-600 rounded-xl px-4 py-2 text-xs font-semibold focus:outline-none focus:border-pink-300">
              <option>Toutes les prestations</option>
            </select>
          </div>

          {/* Onglets de filtrage */}
          <div className="flex flex-wrap items-center gap-2">
            {["CONFIRMÉS", "ANNULÉS", "EN ATTENTE", "NON PRÉSENT", "RAPPORTS"].map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 rounded-xl text-[11px] font-bold tracking-wider transition-all ${
                  activeTab === tab
                    ? "bg-pink-600 text-white shadow-sm"
                    : "text-gray-400 hover:bg-pink-50 hover:text-pink-600"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Tableau des prestations */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="text-[11px] font-bold text-gray-400 border-b border-gray-100">
                <th className="pb-4">Date</th>
                <th className="pb-4">Styliste</th>
                <th className="pb-4">Prestation</th>
                <th className="pb-4">Nom du client</th>
                <th className="pb-4">Téléphone</th>
                <th className="pb-4">Code réservation</th>
                <th className="pb-4">Statut</th>
                <th className="pb-4 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50 text-xs">
              {appointments.map((item, idx) => (
                <tr key={idx} className="hover:bg-pink-50/20 transition-colors">
                  <td className="py-4 text-gray-500">{item.date}</td>
                  <td className="py-4 font-semibold text-gray-700">{item.stylist}</td>
                  <td className="py-4 text-gray-500">{item.service}</td>
                  <td className="py-4 font-bold text-gray-900">{item.client}</td>
                  <td className="py-4 text-gray-500">{item.number}</td>
                  <td className="py-4 text-gray-500 font-mono text-[11px]">{item.voucher}</td>
                  <td className="py-4">
                    <span className="text-pink-600 font-bold text-[11px]">{item.status}</span>
                  </td>
                  <td className="py-4 text-center">
                    <button className="text-pink-600 hover:text-pink-700 transition-colors">✏️</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Section de statistiques et de l'équipe */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Graphique de fréquentation */}
        <div className="lg:col-span-7 bg-white rounded-3xl p-6 shadow-sm border border-pink-100 flex flex-col justify-between">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-sm font-bold text-gray-900">Fréquentation du Salon</h3>
            <span className="bg-pink-600 text-white text-[10px] font-bold px-3 py-1 rounded-full">
              50 - 75 Visiteurs
            </span>
          </div>

          <div className="relative h-40 w-full flex items-end justify-between px-4 pb-4 border-b border-gray-100">
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 120" preserveAspectRatio="none">
              <path d="M0,80 Q50,10 100,50 T200,90 T300,20 T400,30" fill="none" stroke="#db2777" strokeWidth="3" />
              <path d="M0,110 Q50,80 100,70 T200,30 T300,10 T400,40" fill="none" stroke="#f97316" strokeWidth="3" />
            </svg>
          </div>

          <div className="flex justify-between text-[11px] text-gray-400 font-medium pt-3">
            <span>15 Juin</span>
            <span>16 Juin</span>
            <span>17 Juin</span>
            <span>18 Juin</span>
            <span>19 Juin</span>
          </div>
        </div>

        {/* Présentation de l'équipe */}
        <div className="lg:col-span-5 bg-white rounded-3xl p-6 shadow-sm border border-pink-100 space-y-6">
          <div className="flex justify-between items-center">
            <h3 className="text-sm font-bold text-gray-900">Équipe des Stylistes</h3>
            <button className="text-gray-400 hover:text-gray-600">•••</button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {stylists.map((st, i) => (
              <div key={i} className="flex flex-col items-center text-center space-y-2">
                <img src={st.avatar} alt={st.name} className="w-12 h-12 rounded-full object-cover border-2 border-pink-100 shadow-sm" />
                <div>
                  <h5 className="text-[11px] font-bold text-gray-800 leading-tight">{st.name}</h5>
                  <p className="text-[9px] text-gray-400">{st.role}</p>
                </div>
                <div className="w-8 h-2">
                  <svg viewBox="0 0 30 10" className="w-full h-full">
                    <path d="M0,8 L10,2 L20,9 L30,1" fill="none" stroke={i % 2 === 0 ? "#f97316" : "#db2777"} strokeWidth="2" />
                  </svg>
                </div>
              </div>
            ))}
          </div>
        </div>

      </section>

    </main>
  );
}