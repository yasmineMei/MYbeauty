// src/app/layout.tsx
import type { Metadata } from "next";
import { Poppins, Nunito, Sniglet } from "next/font/google";

import Navbar from "../components/navbar";
import Footer from "../components/footer";

// On configure nos polices fraîches et arrondies
const poppins = Poppins({ 
  subsets: ["latin"], 
  weight: ["300", "400", "500", "600", "700"], // Ajout de poids pour les titres et gras
  variable: "--font-poppins" 
});

const nunito = Nunito({ 
  subsets: ["latin"], 
  weight: ["400", "600"],
  variable: "--font-nunito" 
});

const sniglet = Sniglet({
  subsets: ["latin"],
  weight: ["800"],
  variable: "--font-sniglet"
});

export const metadata: Metadata = {
  title: "MYbeauty | Institut de Beauté & Bien-être",
  description: "Prenez rendez-vous dans votre institut MYbeauty pour vos tresses africaines.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" className={`${poppins.variable} ${nunito.variable} ${sniglet.variable}`}>
      {/* MODIFICATION : On injecte poppins.className ici pour l'appliquer par défaut partout */}
      <body className={`${poppins.className} antialiased min-h-screen flex flex-col justify-between`}>
        <div>
          <Navbar />
          <main>{children}</main>
        </div>
        <Footer />
      </body>
    </html>
  );
}