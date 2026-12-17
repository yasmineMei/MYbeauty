// src/app/layout.tsx
import "./globals.css";

export const metadata = {
  title: "MYbeauty",
  description: "Salon de coiffure & bien-être",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}