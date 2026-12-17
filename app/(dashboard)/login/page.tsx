"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    // Simulation de validation simple
    if (!email || !password) {
      setError("Veuillez remplir tous les champs.");
      return;
    }

    // Redirection vers le Dashboard après connexion réussie
    router.push("/dashboard");
  };

  return (
    <main className="relative min-h-screen bg-[#fcf8f8] flex items-center justify-center px-4 font-sans overflow-hidden">
      
      {/* TEXTE DE FOND GÉANT */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full overflow-hidden select-none pointer-events-none z-0 text-center">
        <span className="font-bubble font-black text-[9rem] sm:text-[15rem] md:text-[20rem] uppercase leading-none text-[#f472b6]/10 tracking-tighter block">
          Admin
        </span>
      </div>

      {/* CARTE DE CONNEXION */}
      <div className="w-full max-w-md bg-white rounded-[2.5rem] p-8 sm:p-10 shadow-lg border border-pink-100/60 relative z-10 space-y-8">
        
        {/* LOGO & EN-TÊTE */}
        <div className="text-center space-y-3">
          <Link href="/" className="inline-block">
            <img 
              src="/logomybeauty.png" 
              alt="Logo MYbeauty" 
              className="h-16 w-auto mx-auto object-contain"
            />
          </Link>
          <div>
            <h1 className="text-2xl font-black text-gray-900 uppercase tracking-tight">
              Espace Pro
            </h1>
            <p className="text-xs text-gray-400 mt-1">
              Connectez-vous pour accéder au tableau de bord.
            </p>
          </div>
        </div>

        {/* MESSAGE D'ERREUR */}
        {error && (
          <div className="bg-pink-50 border border-pink-200 text-pink-600 text-xs font-semibold px-4 py-3 rounded-2xl text-center">
            {error}
          </div>
        )}

        {/* FORMULAIRE */}
        <form onSubmit={handleSubmit} className="space-y-5">
          
          {/* Champ Email */}
          <div className="space-y-1.5">
            <label className="text-[11px] font-bold uppercase text-gray-400 block">
              Adresse Email
            </label>
            <input 
              type="email" 
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@mybeauty.fr"
              className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-4 py-3.5 text-xs text-gray-800 focus:outline-none focus:border-pink-500 transition-colors"
            />
          </div>

          {/* Champ Mot de Passe */}
          <div className="space-y-1.5">
            <div className="flex justify-between items-center">
              <label className="text-[11px] font-bold uppercase text-gray-400 block">
                Mot de passe
              </label>
              <button 
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="text-[10px] font-bold text-pink-500 hover:underline focus:outline-none"
              >
                {showPassword ? "Masquer" : "Afficher"}
              </button>
            </div>
            <input 
              type={showPassword ? "text" : "password"} 
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-4 py-3.5 text-xs text-gray-800 focus:outline-none focus:border-pink-500 transition-colors"
            />
          </div>

          {/* Option Se souvenir de moi */}
          <div className="flex items-center justify-between text-xs pt-1">
            <label className="flex items-center gap-2 text-gray-500 cursor-pointer select-none">
              <input 
                type="checkbox" 
                className="rounded text-pink-500 focus:ring-pink-400 border-gray-300 w-4 h-4 accent-pink-500"
              />
              <span className="text-[11px]">Se souvenir de moi</span>
            </label>
            <a href="#" className="text-[11px] text-pink-500 font-bold hover:underline">
              Oublié ?
            </a>
          </div>

          {/* Bouton Capsule de Connexion */}
          <div className="pt-3">
            <button 
              type="submit" 
              className="w-full inline-flex items-center justify-center gap-3 bg-pink-600 text-white text-xs font-bold uppercase tracking-wider py-4 rounded-full hover:bg-pink-700 transition-all shadow-md shadow-pink-200 group"
            >
              <span>Se connecter</span>
              <div className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center group-hover:translate-x-1 transition-transform">
                <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </div>
            </button>
          </div>

        </form>

        {/* LIEN DE RETOUR */}
        <div className="text-center pt-2">
          <Link 
            href="/" 
            className="inline-flex items-center gap-1.5 text-xs font-medium text-gray-400 hover:text-pink-600 transition-colors"
          >
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
            </svg>
            <span>Retour au site principal</span>
          </Link>
        </div>

      </div>

    </main>
  );
}