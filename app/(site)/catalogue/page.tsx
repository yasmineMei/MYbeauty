"use client";

import { useState } from "react";
import Link from "next/link";

export default function Catalogue() {
  const [filtreActif, setFiltreActif] = useState("Tous");

  const categories = ["Tous", "Tresses", "Soins", "Ongles"];

  const produitsCatalogue = [
    { id: 1, titre: "Knotless Braids XL", categorie: "Tresses", image: "/image-cat.png" },
    { id: 2, titre: "Soin Capillaire Hydratant", categorie: "Soins", image: "/hero-image.jpeg" },
    { id: 3, titre: "Nail Art Chrome Pink", categorie: "Ongles", image: "/Instagram-removebg-preview.jpg" },
    { id: 4, titre: "Box Braids Medium", categorie: "Tresses", image: "/Instagram-removebg-preview.jpg" },
    { id: 5, titre: "Soin du Visage Éclat", categorie: "Soins", image: "/image-cat.png" },
    { id: 6, titre: "Nattes Collées Graphiques", categorie: "Tresses", image: "/hero-image.jpeg" },
  ];

  const produitsFiltrés = filtreActif === "Tous" 
    ? produitsCatalogue 
    : produitsCatalogue.filter(p => p.categorie === filtreActif);

  return (
    <main className="relative min-h-screen bg-[#f4f4f4] px-4 sm:px-8 lg:px-16 py-24 font-sans overflow-hidden">
      
      {/* TEXTE DE FOND GÉANT (Fidèle à l'esprit "HUSH" de l'image_91719a.png) */}
      <div className="absolute top-10 left-6 w-full overflow-hidden select-none pointer-events-none z-0">
        <span className="font-bubble font-black text-[7rem] sm:text-[11rem] md:text-[14rem] lg:text-[16rem] uppercase leading-none text-[#f472b6]/10 tracking-tighter block">
          Gallery
        </span>
      </div>

      <div className="max-w-6xl mx-auto relative z-10 mt-12 space-y-12">
        
        {/* EN-TÊTE DE LA PAGE */}
        <div className="text-center max-w-xl mx-auto space-y-4">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 uppercase tracking-wide">
            Le Catalogue
          </h1>
          <p className="text-gray-500 text-sm leading-relaxed">
            Explorez nos réalisations les plus marquantes. Des styles protecteurs précis, des soins profonds et des inspirations uniques créés par MYbeauty.
          </p>
        </div>

        {/* FILTRES DE NAVIGATION STYLE CAPSULE */}
        <div className="flex flex-wrap justify-center gap-2 sm:gap-3">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFiltreActif(cat)}
              className={`px-5 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all border ${
                filtreActif === cat
                  ? "bg-[#1c1c1c] text-white border-[#1c1c1c] shadow-sm scale-105"
                  : "bg-white text-gray-600 border-gray-200 hover:border-pink-300 hover:bg-pink-50/20"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* GRILLE DE MOSAÏQUE ASYMÉTRIQUE POP */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 pt-6">
          {produitsFiltrés.map((produit, index) => {
            // Création d'une alternance de hauteur de carte pour reproduire la asymétrie de l'image_91719a.png
            const isTall = index % 3 === 1;

            return (
              <div 
                key={produit.id} 
                className={`flex flex-col relative group cursor-pointer select-none rounded-[2.25rem] bg-white border border-pink-100/30 overflow-hidden shadow-sm transition-all duration-300 hover:shadow-md ${
                  isTall ? "lg:translate-y-4" : ""
                }`}
              >
                {/* Conteneur Image avec hauteur asymétrique */}
                <div className={`relative w-full overflow-hidden bg-gray-50 ${isTall ? "h-[360px]" : "h-[290px]"}`}>
                  <img 
                    src={produit.image} 
                    alt={produit.titre} 
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />

                  {/* Overlay au survol : fait apparaître le lien de réservation */}
                  <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-[1px]">
                    <Link 
                      href="/contact" 
                      className="bg-white text-black text-xs font-bold px-5 py-2.5 rounded-full shadow-lg transform translate-y-3 group-hover:translate-y-0 transition-all duration-300 hover:bg-pink-500 hover:text-white"
                    >
                      Je veux la même chose
                    </Link>
                  </div>
                </div>

                {/* Bloc d'information épuré en bas de carte */}
                <div className="p-5 flex items-center justify-between bg-white border-t border-gray-50 z-10">
                  <div className="space-y-0.5">
                    <span className="text-[9px] font-bold tracking-widest text-pink-500 uppercase">
                      {produit.categorie}
                    </span>
                    <h3 className="text-sm font-bold text-gray-900 truncate max-w-[180px]">
                      {produit.titre}
                    </h3>
                  </div>
                  
                  {/* Petit icône flèche Y2K décoratif */}
                  <div className="w-7 h-7 rounded-full bg-gray-50 border border-gray-100 flex items-center justify-center group-hover:bg-pink-50 group-hover:border-pink-200 transition-colors">
                    <svg className="w-3 h-3 text-gray-400 group-hover:text-pink-500 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
                    </svg>
                  </div>
                </div>

              </div>
            );
          })}
        </div>

        {/* Message si aucun produit ne correspond (sécurité) */}
        {produitsFiltrés.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-400 text-sm">Aucun visuel disponible dans cette catégorie pour le moment.</p>
          </div>
        )}

      </div>
    </main>
  );
}