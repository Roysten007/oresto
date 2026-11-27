import React, { useState } from "react";
import Navbar from "../components/landing/Navbar";
import Footer from "../components/landing/Footer";
import LandingHero, { BusinessSector } from "../components/landing/LandingHero";
import LandingProblem from "../components/landing/LandingProblem";
import LandingInteractiveDemo from "../components/landing/LandingInteractiveDemo";
import LandingSolution from "../components/landing/LandingSolution";
import LandingPivot from "../components/landing/LandingPivot";
import LandingPaymentMarquee from "../components/landing/LandingPaymentMarquee";
import LandingIzaSection from "../components/landing/LandingIzaSection";
import LandingAffiliateSection from "../components/landing/LandingAffiliateSection";
import LandingReviews from "../components/landing/LandingReviews";
import LandingValueStack from "../components/landing/LandingValueStack";
import LandingFAQ from "../components/landing/LandingFAQ";
import LandingFinalCTA from "../components/landing/LandingFinalCTA";
import SEOHead from "../components/SEOHead";

const AIChatBot = React.lazy(() => import("../components/AIChatBot"));

const LANDING_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Oresto",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  offers: [
    {
      "@type": "Offer",
      name: "Formule Mensuelle",
      price: "5000",
      priceCurrency: "XOF",
      description: "5 000 FCFA / mois par établissement, sans engagement, 14 jours d'essai gratuit.",
    },
    {
      "@type": "Offer",
      name: "Formule Annuelle (2 mois offerts)",
      price: "50000",
      priceCurrency: "XOF",
      description: "50 000 FCFA / an par établissement (au lieu de 60 000 FCFA). Économisez 10 000 FCFA.",
    },
  ],
  description:
    "Plateforme SaaS tout-en-un pour digitaliser restaurants, boutiques en ligne et résidences/hôtels en Afrique.",
  url: "https://oresto.app",
};

export default function ProLanding() {
  const [activeSector, setActiveSector] = useState<BusinessSector>("restaurant");

  return (
    <div className="min-h-screen bg-white text-[#0B1220] font-sub selection:bg-orange-100 selection:text-[#E05A00] overflow-x-clip">
      {/* Balises SEO & Schema.org JSON-LD */}
      <SEOHead
        title="Oresto — Digitalisez votre Restaurant, Boutique ou Hôtel en Afrique"
        description="Plateforme SaaS tout-en-un pour restaurants, boutiques e-commerce et résidences/hôtels en Afrique. Catalogue en ligne, commandes directes WhatsApp et Mobile Money sans commission."
        keywords={[
          "oresto",
          "restaurant bénin",
          "boutique en ligne cotonou",
          "créer site vitrine afrique",
          "menu qr code restaurant",
          "mobile money mtn moov",
          "commande whatsapp bénin",
          "site hôtel cotonou",
          "logiciel restaurant afrique",
        ]}
        url="https://oresto.app"
        type="website"
        jsonLd={LANDING_JSON_LD}
      />

      {/* Navigation blanche épurée + Barre de progression */}
      <Navbar />

      <main>
        {/* 1. Hero clair ensoleillé (photo humaine + sélecteur secteur) */}
        <LandingHero activeSector={activeSector} onSelectSector={setActiveSector} />

        {/* 2. Histoire humaine & Calculateur d'économie */}
        <div id="probleme">
          <LandingProblem activeSector={activeSector} />
        </div>

        {/* 3. Simulation interactive 2 onglets dans iPhone (Côté client / Côté gérant) */}
        <div id="simulation">
          <LandingInteractiveDemo activeSector={activeSector} />
        </div>

        {/* 4. Alternance iPhone Stocks & QR Code */}
        <div id="fonctionnalites">
          <LandingSolution activeSector={activeSector} />
        </div>

        {/* 5. Grande bannière photo plein cadre + carte flottante blanche */}
        <LandingPivot />

        {/* 6. Sélecteur interactif pays & réseaux d'Afrique de l'Ouest */}
        <LandingPaymentMarquee />

        {/* 7. IZA AI sur iPhone clair */}
        <LandingIzaSection />

        {/* 8. Programme Partenaires & Affiliation (photo atelier + simulateur 20%) */}
        <LandingAffiliateSection />

        {/* 9. Avis commerçants vérifiés */}
        <LandingReviews />

        {/* 10. Tarifs transparents */}
        <div id="tarifs">
          <LandingValueStack activeSector={activeSector} />
        </div>

        {/* 11. Questions fréquentes */}
        <div id="faq">
          <LandingFAQ />
        </div>

        {/* 12. Bannière finale orange #FF6B00 avec QR + iPhone émergent */}
        <LandingFinalCTA />
      </main>

      {/* Assistant IA Flottant IZA (uniquement le logo du robot) */}
      <React.Suspense fallback={null}>
        <AIChatBot mode="landing" />
      </React.Suspense>

      {/* Footer officiel */}
      <Footer />
    </div>
  );
}
