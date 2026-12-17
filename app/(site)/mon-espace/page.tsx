"use client";

import { useState } from "react";
import Link from "next/link";

export default function MonEspace() {
  // Simulation des informations utilisateur et de ses rendez-vous
  const [userProfile] = useState({
    prenom: "Grace",
    nom: "Smith",
    email: "grace.smith@example.com",
    telephone: "06 00 00 00 00"
  });

  const [reservations] = useState([
    {
      id: "REV-2026-A9",
      prestation: "Box Braids (Knotless) - Medium",
      date: "06 Juillet 2026",
      heure: "11:30",
      statut: "Confirmé", // Peut être "En attente", "Confirmé", "Passé"
      color: "bg-emerald-500",
      image: "/Instagram-removebg-preview.jpg"
    },
    {
      id: "REV-2026-B2",
      prestation: "Soin Capillaire Profond & Massage",
      date: "14 Mai 2026",
      heure: "14:00",
      statut: "Passé",
      color: "bg-gray-400",
      image: "/image-cat.png"
    }
  ]);

  return (
    <main className="relative min-h-screen bg-[#f4f4f4] px-4 sm:px-8 lg:px-16 py-24 font-sans overflow-hidden">
      
      {/* TEXTE DE FOND GÉANT (Fidèle à l'esprit "HUSH" de l'image_91719a.png) */}
      <div className="absolute top-10 left-6 w-full overflow-hidden select-none pointer-events-none z-0">
        <span className="font-bubble font-black text-[7rem] sm:text-[11rem] md:text-[14rem] lg:text-[16rem] uppercase leading-none text-[#f472b6]/10 tracking-tighter block">
          My Space
        </span>
      </div>

      <div className="max-w-6xl mx-auto relative z-10 mt-12 space-y-12">
        
        {/* EN-TÊTE DE BIENVENUE */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 bg-[#fcbcac]/20 rounded-[2.5rem] p-6 sm:p-8 border border-pink-100/30">
          <div className="space-y-1 text-center sm:text-left">
            <span className="text-[10px] font-bold tracking-widest text-pink-500 uppercase block">Tableau de bord</span>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 uppercase">
              Hello, {userProfile.prenom} ✨
            </h1>
            <p className="text-gray-500 text-xs sm:text-sm">Ravi de vous revoir dans votre espace personnel MYbeauty.</p>
          </div>
          
          <Link 
            href="/contact" 
            className="inline-flex items-center gap-3 bg-[#1c1c1c] text-white text-xs font-bold uppercase tracking-wider px-5 py-3 rounded-full hover:bg-black transition-all shadow-sm group"
          >
            <span>Nouvelle réservation</span>
            <div className="w-4 h-4 rounded-full bg-white/20 flex items-center justify-center group-hover:translate-x-0.5 transition-transform">
              <svg className="w-2.5 h-2.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
              </svg>
            </div>
          </Link>
        </div>

        {/* CONTENU PRINCIPAL ASYMÉTRIQUE (Grille 2 Colonnes) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* BLOC GAUCHE (7 Cols) : Vos Réservations & Vérification Statut */}
          <div className="lg:col-span-7 space-y-6">
            <h2 className="text-lg font-black text-gray-900 uppercase tracking-tight">
              Vos rendez-vous
            </h2>

            <div className="space-y-4">
              {reservations.map((res) => (
                <div 
                  key={res.id} 
                  className="bg-white rounded-[2rem] p-5 border border-pink-100/50 shadow-sm flex flex-col sm:flex-row items-start sm:items-center gap-5 justify-between group"
                >
                  {/* Visuel + Détails */}
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 rounded-2xl overflow-hidden bg-gray-50 flex-shrink-0">
                      <img src={res.image} alt={res.prestation} className="w-full h-full object-cover" />
                    </div>
                    <div className="space-y-1">
                      <span className="text-[10px] text-gray-400 font-bold block">{res.id}</span>
                      <h3 className="text-sm font-bold text-gray-800 leading-snug group-hover:text-pink-600 transition-colors">
                        {res.prestation}
                      </h3>
                      <p className="text-xs text-gray-500">
                        📅 {res.date} à <span className="font-semibold text-gray-700">{res.heure}</span>
                      </p>
                    </div>
                  </div>

                  {/* Statut de confirmation stylisé */}
                  <div className="flex sm:flex-col items-center sm:items-end justify-between w-full sm:w-auto pt-3 sm:pt-0 border-t sm:border-t-0 border-gray-100">
                    <div className="flex items-center gap-2 bg-gray-50 px-3 py-1.5 rounded-full border border-gray-100">
                      <span className={`w-2 h-2 rounded-full ${res.color} ${res.statut === "Confirmé" ? "animate-pulse" : ""}`} />
                      <span className="text-[11px] font-bold uppercase tracking-wider text-gray-700">
                        {res.statut}
                      </span>
                    </div>
                  </div>

                </div>
              ))}
            </div>
          </div>

          {/* BLOC DROITE (5 Cols) : Informations du Profil */}
          <div className="lg:col-span-5 bg-white rounded-[2.5rem] p-6 sm:p-8 border border-pink-100/50 shadow-sm space-y-6">
            <div>
              <h2 className="text-lg font-black text-gray-900 uppercase tracking-tight">
                Mon Profil
              </h2>
              <p className="text-xs text-gray-400">Gérez vos coordonnées de contact pour vos rendez-vous.</p>
            </div>

            <div className="space-y-4">
              <div className="space-y-1 bg-gray-50 px-4 py-3 rounded-2xl border border-gray-100">
                <span className="text-[9px] font-bold uppercase text-gray-400 block">Nom complet</span>
                <span className="text-sm font-semibold text-gray-800">{userProfile.prenom} {userProfile.nom}</span>
              </div>

              <div className="space-y-1 bg-gray-50 px-4 py-3 rounded-2xl border border-gray-100">
                <span className="text-[9px] font-bold uppercase text-gray-400 block">Adresse Email</span>
                <span className="text-sm font-semibold text-gray-800">{userProfile.email}</span>
              </div>

              <div className="space-y-1 bg-gray-50 px-4 py-3 rounded-2xl border border-gray-100">
                <span className="text-[9px] font-bold uppercase text-gray-400 block">Numéro de Téléphone</span>
                <span className="text-sm font-semibold text-gray-800">{userProfile.telephone}</span>
              </div>
            </div>

            {/* Bouton Capsule d'action secondaire */}
            <div className="pt-2">
              <button 
                type="button" 
                className="w-full text-center bg-[#f472b6]/10 text-[#f472b6] hover:bg-[#f472b6]/20 text-xs font-bold uppercase tracking-wider py-3 rounded-full transition-all border border-[#f472b6]/20"
              >
                Modifier mes informations
              </button>
            </div>
          </div>

        </div>

      </div>
    </main>
  );
}