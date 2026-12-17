"use client";

import Link from "next/link";

export default function Tarif() {
  const categoriesTarifs = [
    {
      nom: "Tresses & Coiffures",
      prestations: [
        { titre: "Tresses Africaines Classiques", prix: "65€", duree: "2h30 moyenne" },
        { titre: "Box Braids (Knotless)", prix: "85€", duree: "3h30 moyenne" },
        { titre: "Cornrows / Nattes Collées", prix: "45€", duree: "1h15 moyenne" },
      ]
    },
    {
      nom: "Soins Sublimateurs",
      prestations: [
        { titre: "Soin du Visage Éclat", prix: "50€", duree: "45 min" },
        { titre: "Soin Capillaire Profond (Boucles & Crépus)", prix: "60€", duree: "1h15" },
        { titre: "Manucure & Nail Art Minimaliste", prix: "35€", duree: "45 min" },
      ]
    },
    {
      nom: "Massages & Détente",
      prestations: [
        { titre: "Massage Signature aux Huiles", prix: "75€", duree: "60 min" },
        { titre: "Rituel Relaxation Crânienne", prix: "40€", duree: "30 min" },
      ]
    }
  ];

  return (
    <main className="relative min-h-screen bg-[#f4f4f4] px-4 sm:px-8 lg:px-16 py-24 font-sans overflow-hidden">
      
      {/* TEXTE DE FOND GÉANT (Fidèle à l'esprit "HUSH" de l'image_91719a.png) */}
      <div className="absolute top-10 left-6 w-full overflow-hidden select-none pointer-events-none z-0">
        <span className="font-bubble font-black text-[7rem] sm:text-[11rem] md:text-[14rem] lg:text-[16rem] uppercase leading-none text-[#f472b6]/10 tracking-tighter block">
          Pricing
        </span>
      </div>

      <div className="max-w-4xl mx-auto relative z-10 mt-12">
        
        {/* EN-TÊTE DE LA PAGE */}
        <div className="text-center max-w-xl mx-auto mb-16 space-y-4">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 uppercase tracking-wide">
            La carte des prix
          </h1>
          <p className="text-gray-500 text-sm leading-relaxed">
            Des tarifs transparents, des prestations sur-mesure et une attention unique dédiée à votre bien-être. Trouvez l'expérience MYbeauty faite pour vous.
          </p>
        </div>

        {/* AFFICHAGE DES TARIFS PAR CATÉGORIES (Design Asymétrique) */}
        <div className="space-y-12">
          {categoriesTarifs.map((categorie, catIndex) => (
            <div 
              key={catIndex} 
              className="bg-white rounded-[2.5rem] p-6 sm:p-10 shadow-sm border border-pink-100/50"
            >
              {/* Titre de la catégorie */}
              <h2 className="text-lg font-black text-gray-900 uppercase tracking-wider mb-6 border-b border-gray-100 pb-2 text-pink-500">
                {categorie.nom}
              </h2>

              {/* Liste des lignes de prix */}
              <div className="space-y-6">
                {categorie.prestations.map((prestation, index) => (
                  <div 
                    key={index} 
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 group cursor-pointer"
                  >
                    {/* Gauche : Titre et badge durée */}
                    <div className="space-y-1">
                      <h3 className="text-base font-semibold text-gray-800 group-hover:text-pink-600 transition-colors">
                        {prestation.titre}
                      </h3>
                      <span className="inline-block text-[10px] uppercase font-bold tracking-wider text-gray-400 bg-gray-50 px-2.5 py-0.5 rounded-full">
                        ⏱️ {prestation.duree}
                      </span>
                    </div>

                    {/* Droite : Ligne pointillée décorative (cachée sur mobile) et Prix */}
                    <div className="hidden sm:block flex-grow mx-4 border-b border-dashed border-gray-200 group-hover:border-pink-200 transition-colors" />
                    
                    <div className="text-right">
                      <span className="text-xl font-black text-gray-900 font-sans">
                        {prestation.prix}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* CALL TO ACTION : Bouton Capsule signature Y2K */}
        <div className="mt-16 bg-[#fcbcac]/20 rounded-[2rem] p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="text-center sm:text-left">
            <h3 className="text-base font-bold text-gray-900 uppercase">Une idée précise en tête ?</h3>
            <p className="text-xs text-gray-500 mt-1">Planifiez votre prestation dès maintenant et importez vos photos d'inspiration.</p>
          </div>
          
          <Link 
            href="/contact" 
            className="inline-flex items-center gap-4 bg-[#f472b6] text-white text-xs font-bold uppercase tracking-wider px-6 py-3.5 rounded-full hover:bg-pink-600 transition-all shadow-md group whitespace-nowrap"
          >
            <span>Prendre rendez-vous</span>
            <div className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center group-hover:translate-x-1 transition-transform">
              <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </div>
          </Link>
        </div>

      </div>
    </main>
  );
}