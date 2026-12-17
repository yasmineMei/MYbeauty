// app/components/navbar.tsx
"use client";
import { useState } from "react";
import Link from "next/link";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    // Position absolue pour chevaucher l'image du Hero
    <nav className="absolute top-0 left-0 w-full z-40 bg-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Grille symétrique à 3 colonnes sur Desktop, h-24 pour une marge haute réduite */}
        <div className="flex justify-between md:grid md:grid-cols-3 h-24 items-center">
          
          {/* 1. GAUCHE : Liens Desktop alignés HORIZONTALEMENT (Gris clair par défaut, rose au survol/actif) */}
          <div className="hidden md:flex flex-row items-center space-x-4 lg:space-x-6 justify-start text-left">
            <Link href="/" className="text-pink-600 font-bold text-xs lg:text-xs tracking-wide whitespace-nowrap transition-colors">Accueil</Link>
            <Link href="/catalogue" className="text-gray-400 hover:text-pink-600 font-medium text-xs lg:text-xs tracking-wide whitespace-nowrap transition-colors">Catalogue</Link>
            <Link href="/tarifs" className="text-gray-400 hover:text-pink-600 font-medium text-xs lg:text-xs tracking-wide whitespace-nowrap transition-colors">Tarifs</Link>
            <Link href="/contact" className="text-gray-400 hover:text-pink-600 font-medium text-xs lg:text-xs tracking-wide whitespace-nowrap transition-colors">Contact</Link>
          </div>

          {/* 2. CENTRE : Le Logo (Milieu sur desktop, à gauche sur mobile) */}
          <div className="flex justify-start md:justify-center items-center">
            <Link href="/">
              <img 
                src="/logomybeauty.png" 
                alt="Logo MYbeauty" 
                className="h-26 w-auto object-contain"
              />
            </Link>
          </div>

          {/* 3. DROITE : Icône Mon Espace à gauche du bouton Réserver */}
          <div className="flex justify-end items-center space-x-5">
            
            {/* Lien Mon Espace + Icône Person (Uniquement Desktop) */}
            <Link 
              href="/mon-espace" 
              className="hidden md:flex items-center space-x-1.5 text-pink-600 hover:text-pink-600 transition-colors font-medium text-xs lg:text-sm tracking-wide whitespace-nowrap"
            >
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </Link>

            {/* Bouton Réserver (Uniquement Desktop) */}
            <Link 
              href="/contact" 
              className="hidden md:inline-block bg-white text-pink-600 px-6 py-2.5 rounded-full border border-pink-600 hover:bg-pink-700 hover:text-white transition-all  font-medium text-xs"
            >
              Réserver
            </Link>

            {/* Menu Hamburger Mobile */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden text-gray-900 hover:text-pink-600 focus:outline-none"
            >
              <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>

        </div>
      </div>

      {/* Menu Mobile */}
      {isOpen && (
        <div className="md:hidden bg-white/95 backdrop-blur-md px-6 py-5 space-y-3 shadow-xl border-b border-pink-100 mx-4 rounded-2xl text-gray-900 transition-all">
          <Link href="/" onClick={() => setIsOpen(false)} className="block text-pink-600 font-semibold py-2 border-b border-gray-50">Accueil</Link>
          <Link href="/catalogue" onClick={() => setIsOpen(false)} className="block text-gray-400 hover:text-pink-600 font-medium py-2 border-b border-gray-50">Catalogue</Link>
          <Link href="/tarifs" onClick={() => setIsOpen(false)} className="block text-gray-400 hover:text-pink-600 font-medium py-2 border-b border-gray-50">Tarifs</Link>
          
          {/* Mon Espace avec Icône Person - Mobile */}
          <Link 
            href="/mon-espace" 
            onClick={() => setIsOpen(false)} 
            className="flex items-center space-x-2 text-gray-400 hover:text-pink-600 font-medium py-2 border-b border-gray-50"
          >
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
            <span>Mon espace</span>
          </Link>

          <Link href="/contact" onClick={() => setIsOpen(false)} className="block text-gray-400 hover:text-pink-600 font-medium py-2 border-b border-gray-50">Contact</Link>
          
          <div className="pt-2">
            <Link 
              href="/reservation" 
              onClick={() => setIsOpen(false)} 
              className="block text-center bg-pink-600 text-white px-5 py-3 rounded-full font-medium hover:bg-pink-700 shadow-sm transition-colors"
            >
              Réserver une prestation
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}