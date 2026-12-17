// src/components/footer.tsx
import Link from "next/link";

export default function Footer() {
  return (
    /* L'arrière-plan global s'accorde avec le fond de votre site (amber-50/30) pour faire ressortir la carte */
    <div className="bg-amber-50/30 w-full px-4 sm:px-6 lg:px-10 pb-10 pt-4">
      
      {/* Conteneur principal : Style "Carte flottante noire" inspiré de télécharger (3).jpg */}
      <footer className="max-w-7xl mx-auto bg-[#f573b6] text-[#A3A3A3] rounded-[2rem] p-10 md:p-7 shadow-xl font-sans">
        
        {/* Grille principale à 4 colonnes de l'image */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8">
          
          {/* Colonne 1 : Marque, Description et Réseaux Sociaux */}
          <div className="space-y-1">
            <Link href="/" className="inline-block">
              <img 
                src="/logomybeauty.png" 
                alt="Logo MYbeauty" 
                className="h-17 w-auto object-contain" 
                // brightness-0 invert transforme votre logo en blanc pur minimaliste comme sur l'image
              />
            </Link>
            <p className="text-xs -top-5 text-white font-light max-w-sm ml-2">
              La référence en tresses et en coiffures protectrices. Un savoir-faire professionnel et une passion pour la beauté.
            </p>
            
            {/* Ronds blancs des réseaux sociaux, parfaitement identiques à l'image */}
            <div className="flex space-x-3 pt-2 mt-4 ml-2">
              {/* Instagram */}
              <a href="#" className="h-9 w-9 rounded-full bg-white flex items-center justify-center text-[#de0767] hover:bg-gray-200 transition-colors" aria-label="Instagram">
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </a>
              {/* Facebook */}
              <a href="#" className="h-9 w-9 rounded-full bg-white flex items-center justify-center text-[#de0767] hover:bg-gray-200 transition-colors" aria-label="Facebook">
                <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M9 8H7v3h2v9h3v-9h3.6l.4-3H12V6c0-.9.4-1.2 1.2-1.2H15V2h-2.8C9.7 2 9 3.4 9 5.5V8z" />
                </svg>
              </a>  
              {/* TikTok */}
              <a href="#" className="h-9 w-9 rounded-full bg-white flex items-center justify-center text-[#de0767] hover:bg-gray-200 transition-colors" aria-label="TikTok">
                <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.03 1.73 4.11 1.08.99 2.53 1.51 4.01 1.54v3.83c-1.63-.02-3.23-.55-4.55-1.52-.31-.22-.61-.47-.88-.74v6.62c.02 1.8-.54 3.63-1.67 5.04-1.46 1.79-3.79 2.85-6.11 2.76-2.55-.07-5.06-1.55-6.28-3.79-1.37-2.48-1.25-5.73.34-8.08 1.4-2.04 3.86-3.25 6.35-3.12v3.87c-1.33-.09-2。71。45-3。48 1。56-.75 1。04-.79 2。52-.1 3。59。7 1。09 2。05 1。7 3。35 1。5 1。27-.17 2。37-1。19 2。53-2。46。04-.26。04-.52。04-.78V。02z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Colonne 2 : Liens de navigation (Extra Links) */}
          <div className="md:pl-16 md:mt-5">
            <h3 className="text-[#de0767] font-bubble mb-5 text-2sm tracking-wide">
              Navigation
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link href="/" className="text-white hover:text-gray-300 text-2xs transition-colors duration-200">
                  Accueil
                </Link>
              </li>
              <li>
                <Link href="/catalogue" className="text-white hover:text-gray-300 text-2xs transition-colors duration-200">
                  Catalogue
                </Link>
              </li>
              <li>
                <Link href="/tarifs" className="text-white hover:text-gray-300 text-2xs transition-colors duration-200">
                  Tarifs
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-white hover:text-gray-300 transition-colors duration-200">
                  A propos
                </Link>
              </li>
            </ul>
          </div>

          {/* Colonne 3 : Horaires */}
          <div className="md:pl-16 md:mt-5 ">
            <h3 className="text-[#fcbcac] font-bubble mb-5 text-2sm tracking-wide">
              Horaires
            </h3>
            <ul className="space-y-3 text-sm text-pink-100 font-medium">
              <li className="flex justify-between border-b border-pink-400/40 pb-1">
                <span>Lun - Ven :</span>
                <span className="text-white">09:00 - 19:00</span>
              </li>
              <li className="flex justify-between border-b border-pink-400/40 pb-1">
                <span>Samedi :</span>
                <span className="text-white">09:00 - 19:00</span>
              </li>
              <li className="flex justify-between pb-1">
                <span>Dimanche :</span>
                <span className="text-white bg-pink-700/20 px-2 py-0.5 rounded text-xs">Fermé</span>
              </li>
            </ul>
          </div>

          {/* Colonne 4 : Informations de Contact directes */}
          <div className="md:pl-16 md:mt-5">
            <h3 className="text-[#de0767] font-bubble mb-5 text-2sm tracking-wide">
              Contact
            </h3>
            <div className="space-y-4 text-sm leading-relaxed font-medium">
              {/* Adresse */}
              <p className="text-white text-xs">
                Monastir, Cité El Omrane,<br />
                5000, Tunisie
              </p>
              
              {/* Email */}
              <p>
                <a href="mailto:meiteyasmine90@gmail.com" className="text-white hover:text-gray-300 text-xs transition-colors break-all">
                  meiteyasmine90@gmail.com
                </a>
              </p>
              
              {/* Téléphone */}
              <p>
                <a href="tel:+21654665760" className="text-white hover:text-gray-300 text-xs transition-colors">
                  +216 54 665 760
                </a>
              </p>
            </div>
          </div>

        </div>

        {/* Ligne discrète de Copyright tout en bas de la carte */}
        <div className="mt-12 pt-8 border-t border-white/30 flex flex-col sm:flex-row justify-between items-center text-xs text-[#555555] gap-4">
          <p>&copy; {new Date().getFullYear()} MYbeauty. Tous droits réservés.</p>
          <div className="flex space-x-4">
            <a href="#" className="hover:text-gray-400">Mentions légales</a>
            <a href="#" className="hover:text-gray-400">Privacy</a>
          </div>
        </div>

      </footer>
    </div>
  );
}