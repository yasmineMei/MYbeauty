"use client";

import { useState } from "react";

export default function Contact() {
  // Liste des coiffures prédéfinies
  const coiffuresDisponibles = [
    "Tresses Africaines Classiques",
    "Box Braids (Knotless)",
    "Cornrows / Nattes Collées",
    "Soin du Visage Éclat",
    "Massage Signature",
    "Autre (Saisir manuellement)"
  ];

  // États pour la gestion du calendrier factice
  const [selectedDate, setSelectedDate] = useState("2026-07-06");
  const [selectedTime, setSelectedTime] = useState("");
  
  // États pour la coiffure (Menu déroulant + option manuelle)
  const [coiffureSelectionnee, setCoiffureSelectionnee] = useState("");
  const [coiffurePersonnalisee, setCoiffurePersonnalisee] = useState("");

  // Simulation de créneaux
  const slots = [
    { time: "09:00", available: 2 },
    { time: "11:30", available: 1 },
    { time: "14:00", available: 0 }, // Complet
    { time: "16:30", available: 3 },
  ];

  return (
    <main className="relative min-h-screen bg-[#f4f4f4] px-4 sm:px-8 lg:px-16 py-24 font-sans overflow-hidden">
      
      {/* TEXTE DE FOND GÉANT (Fidèle à l'esprit "HUSH" de l'image_91719a.png) */}
      <div className="absolute top-10 left-6 w-full overflow-hidden select-none pointer-events-none z-0">
        <span className="font-bubble font-black text-[7rem] sm:text-[11rem] md:text-[14rem] lg:text-[16rem] uppercase leading-none text-[#f472b6]/10 tracking-tighter block">
          Booking
        </span>
      </div>

      <div className="max-w-6xl mx-auto relative z-10 mt-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* COLONNE GAUCHE (4 Cols) : Calendrier & Créneaux */}
          <div className="lg:col-span-5 bg-white rounded-[2.5rem] p-6 sm:p-8 shadow-sm border border-pink-100/50 space-y-6">
            <div>
              <span className="text-[10px] font-bold tracking-widest text-pink-500 uppercase block mb-1">
                Étape 1
              </span>
              <h2 className="text-xl font-extrabold text-gray-900 uppercase tracking-tight">
                Choisir votre date
              </h2>
            </div>

            {/* Input Date personnalisé */}
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase text-gray-400">Sélectionner un jour</label>
              <input 
                type="date" 
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-4 py-3 text-sm font-medium focus:outline-none focus:border-pink-400 transition-colors"
              />
            </div>

            {/* Liste des Horaires Disponibles */}
            <div className="space-y-3">
              <label className="text-xs font-bold uppercase text-gray-400 block">Horaires disponibles</label>
              <div className="grid grid-cols-2 gap-3">
                {slots.map((slot) => {
                  const isFull = slot.available === 0;
                  const isSelected = selectedTime === slot.time;
                  return (
                    <button
                      key={slot.time}
                      type="button"
                      disabled={isFull}
                      onClick={() => setSelectedTime(slot.time)}
                      className={`p-3 rounded-2xl border text-center transition-all flex flex-col items-center justify-center ${
                        isFull 
                          ? "bg-gray-100 border-gray-100 text-gray-300 cursor-not-allowed"
                          : isSelected
                            ? "bg-[#1c1c1c] border-[#1c1c1c] text-white shadow-md scale-[1.02]"
                            : "bg-white border-gray-200 text-gray-800 hover:border-pink-300 hover:bg-pink-50/30"
                      }`}
                    >
                      <span className="text-sm font-bold">{slot.time}</span>
                      <span className={`text-[10px] mt-0.5 ${isFull ? "text-gray-300" : isSelected ? "text-pink-300" : "text-gray-400"}`}>
                        {isFull ? "Complet" : `${slot.available} dispo(s)`}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Rappel visuel pop */}
            <div className="bg-[#fcbcac]/20 rounded-2xl p-4 text-xs text-[#4a2f25] leading-relaxed">
              ✨ Vos tresses demandent de la précision. Pensez à réserver un créneau suffisant ou contactez-nous au besoin.
            </div>
          </div>


          {/* COLONNE DROITE (7 Cols) : Formulaire complet */}
          <form className="lg:col-span-7 bg-white rounded-[2.5rem] p-6 sm:p-10 shadow-sm border border-pink-100/50 space-y-6">
            <div>
              <span className="text-[10px] font-bold tracking-widest text-pink-500 uppercase block mb-1">
                Étape 2
              </span>
              <h2 className="text-xl font-extrabold text-gray-900 uppercase tracking-tight">
                Vos Informations
              </h2>
            </div>

            {/* Inputs Identité */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold uppercase text-gray-400">Prénom</label>
                <input required type="text" placeholder="Ex: Grace" className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-4 py-3 text-sm focus:outline-none focus:border-pink-400 transition-colors" />
              </div>
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold uppercase text-gray-400">Nom</label>
                <input required type="text" placeholder="Ex: Smith" className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-4 py-3 text-sm focus:outline-none focus:border-pink-400 transition-colors" />
              </div>
            </div>

            {/* Coordonnées */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold uppercase text-gray-400">Email</label>
                <input required type="email" placeholder="grace.smith@example.com" className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-4 py-3 text-sm focus:outline-none focus:border-pink-400 transition-colors" />
              </div>
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold uppercase text-gray-400">Téléphone</label>
                <input required type="tel" placeholder="06 00 00 00 00" className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-4 py-3 text-sm focus:outline-none focus:border-pink-400 transition-colors" />
              </div>
            </div>

            {/* Menu Déroulant Hybride (Coiffure disponible / Ajout manuel) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-end">
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold uppercase text-gray-400">Prestation souhaitée</label>
                <select 
                  required
                  value={coiffureSelectionnee}
                  onChange={(e) => setCoiffureSelectionnee(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-4 py-3 text-sm focus:outline-none focus:border-pink-400 transition-colors appearance-none cursor-pointer"
                >
                  <option value="" disabled>-- Choisir une option --</option>
                  {coiffuresDisponibles.map((coiffure, index) => (
                    <option key={index} value={coiffure}>{coiffure}</option>
                  ))}
                </select>
              </div>

              {/* Champ manuel actif uniquement si "Autre" ou non listé */}
              <div className="space-y-1.5 transition-all duration-300">
                <label className="text-[11px] font-bold uppercase text-gray-400">Si non disponible : Précisez</label>
                <input 
                  type="text" 
                  disabled={coiffureSelectionnee !== "Autre (Saisir manuellement)"}
                  value={coiffurePersonnalisee}
                  onChange={(e) => setCoiffurePersonnalisee(e.target.value)}
                  placeholder="Nom de votre coiffure" 
                  className={`w-full border rounded-2xl px-4 py-3 text-sm focus:outline-none transition-colors ${
                    coiffureSelectionnee === "Autre (Saisir manuellement)"
                      ? "bg-white border-pink-300 focus:border-pink-500" 
                      : "bg-gray-100 border-gray-200 text-gray-400 cursor-not-allowed"
                  }`}
                />
              </div>
            </div>

            {/* Zone Message */}
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold uppercase text-gray-400">Message / Instructions particulières</label>
              <textarea rows={3} placeholder="Précisez la longueur souhaitée, l'épaisseur ou toute question..." className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-4 py-3 text-sm focus:outline-none focus:border-pink-400 transition-colors resize-none"></textarea>
            </div>

            {/* Téléversement de fichier (Modèle photo) */}
            <div className="space-y-2">
              <label className="text-[11px] font-bold uppercase text-gray-400 block">Inspirations (Photo de la coiffure souhaitée)</label>
              <div className="border-2 border-dashed border-gray-200 hover:border-pink-300 rounded-2xl p-4 transition-colors bg-gray-50/50 flex flex-col items-center justify-center cursor-pointer relative group">
                <input type="file" accept="image/*" className="absolute inset-0 opacity-0 cursor-pointer w-full h-full" />
                <span className="text-2xl mb-1">📸</span>
                <span className="text-xs text-gray-500 font-medium">Glissez une image ou <span className="text-pink-500 font-bold">parcourez vos fichiers</span></span>
                <span className="text-[10px] text-gray-400 mt-1">PNG, JPG jusqu'à 5Mo</span>
              </div>
            </div>

            {/* Bouton Capsule signature Y2K */}
            <div className="pt-2 flex justify-end">
              <button 
                type="submit" 
                className="inline-flex items-center gap-4 bg-[#f472b6] text-white text-xs font-bold uppercase tracking-wider px-8 py-3.5 rounded-full hover:bg-pink-600 transition-all shadow-md group"
              >
                <span>Confirmer le rendez-vous</span>
                <div className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center group-hover:translate-x-1 transition-transform">
                  <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                  </svg>
                </div>
              </button>
            </div>

          </form>

        </div>
      </div>
    </main>
  );
}