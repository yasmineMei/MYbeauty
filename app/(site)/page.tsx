"use client";

import { useState } from "react";
import Link from "next/link";

export default function Home() {
  const prestationsPhares = [
    { 
      id: 1, 
      titre: "Bohemian Knotless Braids", 
      description: "Des tresses sans nœuds, légères et élégantes, parfaites pour un look bohème chic.", 
      duree: "6h30 moyenne",
      image: "/Bohobraid.jpg" 
    },
    { 
      id: 2, 
      titre: "Fulani Bohemian Braids", 
      description: "Tresses inspirées des styles traditionnels Fulani, ornées de perles et d'accessoires pour un look unique.", 
      duree: "6h30 moyenne",
      image: "/fulani.jpg" 
    },
    { 
      id: 3, 
      titre: "Faux Locs", 
      description: "Détente absolue du corps et de l'esprit aux huiles essentielles.", 
      duree: "60 min moyenne",
      image: "/marley.jpg" 
    },
    { 
      id: 4, 
      titre: "Cornrow Braids", 
      description: "Tresses plaquées au cuir chevelu, parfaites pour un style net et durable.", 
      duree: "2h moyenne",
      image: "/Cornrow.jpg" 
    },
    { 
      id: 5, 
      titre: "Barrel Twist Braids", 
      description: "Tresses torsadées volumineuses, offrant un look audacieux et texturé.", 
      duree: "3h moyenne",
      image: "/barrel.jpg" 
    },
  ];

  // Gestion de la pagination (affichage par groupe de 3)
  const [currentIndex, setCurrentIndex] = useState(0);
  const itemsPerPage = 3;
  const visiblePrestations = prestationsPhares.slice(currentIndex, currentIndex + itemsPerPage);

  const handleNext = () => {
    if (currentIndex + itemsPerPage < prestationsPhares.length) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  return (
    <div className="bg-amber-50/30">
      
      {/* 1. HERO SECTION */}
      <section className="relative h-screen w-full flex items-center justify-center bg-white text-gray-900 overflow-hidden">
        <div 
          className="absolute inset-0 bg-contain bg-center bg-no-repeat z-0 pointer-events-none"
          style={{ backgroundImage: "url('/hero-image.jpeg')" }} 
        />
        <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 z-10 flex justify-between px-6 sm:px-16 md:px-24 lg:px-32 w-full max-w-[1400px] mx-auto select-none pointer-events-none">
          <span className="font-bubble font-bold text-5xl sm:text-7xl md:text-8xl lg:text-[6rem] mr-23 uppercase tracking-wider text-[#fcbcac] drop-shadow-[0_4px_12px_rgba(0,0,0,0.25)]">
            Your
          </span>
          <span className="font-bubble font-bold text-5xl sm:text-7xl md:text-8xl lg:text-[6rem] ml-80 font-black uppercase tracking-wider text-[#F472B6] drop-shadow-[0_4px_12px_rgba(0,0,0,0.25)]">
            Braids
          </span>
        </div>
        <div className="relative z-20 mt-auto mb-16 text-center px-4"></div>
      </section>


      {/* 3. NOS PRESTATIONS PHARES (Modifié selon vos critères) */}
      <section className="bg-[#f4f4f4] w-full px-6 sm:px-12 lg:px-20 py-20 font-sans">
        <div className="max-w-7xl mx-auto">
          
          {/* En-tête avec pagination active */}
          <div className="flex justify-between items-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-bubble text-[#de0767] tracking-tight">
              Nos prestations phares
            </h2>
            
            <div className="flex space-x-3">
              <button 
                onClick={handlePrev}
                disabled={currentIndex === 0}
                className={`w-10 h-10 rounded-full border flex items-center justify-center transition-colors cursor-pointer ${
                  currentIndex === 0 
                    ? "border-gray-200 text-gray-300 cursor-not-allowed" 
                    : "border-gray-300 text-gray-600 hover:bg-gray-200"
                }`}
                aria-label="Précédent"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
                </svg>
              </button>
              <button 
                onClick={handleNext}
                disabled={currentIndex + itemsPerPage >= prestationsPhares.length}
                className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
                  currentIndex + itemsPerPage >= prestationsPhares.length
                    ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                    : "bg-[#1c1c1c] text-white hover:bg-black"
                }`}
                aria-label="Suivant"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                </svg>
              </button>
            </div>
          </div>

          {/* Grille de cartes dynamiques */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 min-h-[420px]">
            {visiblePrestations.map((soin) => (
              <div key={soin.id} className="flex flex-col relative group cursor-pointer select-none">
                
                {/* Conteneur Image + Bouton Réserver */}
                <div className="relative h-[400px] w-full rounded-[2rem] overflow-hidden bg-white shadow-sm">
                  <img 
                    src={soin.image} 
                    alt={soin.titre} 
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />

                  {/* Bouton réservation : visible uniquement au survol (group-hover) */}
                  <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-[1px]">
                    <Link 
                      href="/reservation" 
                      className="bg-white text-black text-sm font-semibold px-6 py-3 rounded-full shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 hover:bg-pink-500 hover:text-white"
                    >
                      Réserver la prestation
                    </Link>
                  </div>
                </div>

                {/* Capsule Bascule : S'agrandit pour afficher la description au survol */}
                <div className="absolute bottom-5 inset-x-4 bg-white rounded-3xl p-5 shadow-sm text-center transition-all duration-300 max-h-[52px] group-hover:max-h-[220px] overflow-hidden">
                  
                  {/* Titre : Toujours affiché */}
                  <h3 className="text-sm font-semibold text-gray-900 leading-snug">
                    {soin.titre}
                  </h3>

                  {/* Contenu secondaire caché : Devient visible uniquement au survol du parent */}
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-70">
                    <p className="text-pink-500 text-[11px] mt-1.5 tracking-wide uppercase font-bold">
                      {soin.duree}
                    </p>
                    <p className="text-gray-500 text-xs mt-2.5 leading-relaxed border-t border-gray-100 pt-2">
                      {soin.description}
                    </p>
                  </div>

                </div>

              </div>
            ))}
          </div>

        </div>
      </section>
      {/* 4. SECTION ENGAGEMENTS & PHILOSOPHIE (Inspirée de l'esthétique image_91719a.png) */}
      <section className="relative bg-white w-full px-6 sm:px-12 lg:px-20 py-28 font-sans overflow-hidden">
        
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          
          {/* COLONNE GAUCHE : Textes et Bouton principal */}
          <div className="lg:col-span-5 space-y-6 z-20">
            <div className="space-y-4 max-w-md">
              <p className="text-gray-700 text-sm sm:text-base leading-relaxed font-normal">
                Notre équipe est passionnée par l'art capillaire et le bien-être. Nous mettons cette passion au service de chaque tresse, de chaque soin et de chaque visage que nous sublimons.
              </p>
              <p className="text-gray-400 text-xs sm:text-sm leading-relaxed">
                Nous adorons expérimenter avec des produits naturels de pointe et des techniques protectrices modernes pour créer des styles qui non seulement répondent à vos attentes, mais inspirent aussi de nouvelles possibilités. Ensemble, explorons le futur de la beauté globale.
              </p>
            </div>

            {/* Bouton Capsule avec flèche fidèle à image_91719a.png */}
            <div className="pt-2">
              <Link 
                href="/about" 
                className="inline-flex items-center gap-3 bg-[#f472b6] text-white text-xs font-bold px-6 py-3 rounded-full hover:bg-pink-600 transition-all shadow-sm group"
              >
                <span>En savoir plus</span>
                <div className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center group-hover:translate-x-1 transition-transform">
                  <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                  </svg>
                </div>
              </Link>
            </div>
          </div>

          {/* COLONNE DROITE : La composition d'images asymétriques en mosaïque */}
          <div className="lg:col-span-7 relative h-[500px] w-full flex items-center justify-end">
            
            {/* 1. L'élément organique en haut à gauche (équivalent de la forme chromée) */}
            <div className="absolute top-0 left-12 w-28 h-28 opacity-90 animate-pulse pointer-events-none text-6xl">
              ✨
            </div>

            {/* 2. Petite image en haut à droite (équivalent des petits sacs roses) */}
            <div className="absolute top-4 right-48 w-36 h-36 rounded-2xl overflow-hidden shadow-md z-10 hidden sm:block">
              <img 
                src="/marley-twist.jpg" 
                alt="Détail soin" 
                className="w-full h-full object-cover"
              />
            </div>

            {/* 3. L'image principale au centre (équivalent des mannequins chromés) */}
            <div className="w-full max-w-[380px] h-[380px] rounded-[2.5rem] overflow-hidden shadow-lg border-4 border-white mr-4 z-0">
              <img 
                src="/patewo braids.jpg" 
                alt="Notre expertise" 
                className="w-full h-full object-cover"
              />
            </div>

            {/* 4. Petite image superposée en bas au premier plan (équivalent de la main rose) */}
            <div className="absolute bottom-4 right-64 w-40 h-40 rounded-3xl overflow-hidden shadow-xl border-4 border-white z-20">
              <img 
                src="/nappy.jpg" 
                alt="Focus tresses" 
                className="w-full h-full object-cover"
              />
            </div>

          </div>

        </div>

        {/* TEXTE DE FOND GÉANT : Le mot "BEAUTY" ou "BRAIDS" en rose bubble gum, placé exactement comme "HUSH" */}
        <div className="absolute bottom-4 left-6 w-full overflow-hidden select-none pointer-events-none z-0">
          <span className="font-bubble font-black text-[9rem] sm:text-[14rem] md:text-[16rem] lg:text-[18rem] uppercase leading-none text-[#f472b6]/20 tracking-tighter block">
            Braids
          </span>
        </div>

      </section>

    </div>
  );
}