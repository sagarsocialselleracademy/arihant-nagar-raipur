import { PROJECT } from "@/lib/project";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { StatsStrip } from "@/components/StatsStrip";
import { Overview } from "@/components/Overview";
import { Location } from "@/components/Location";
import { MasterPlan } from "@/components/MasterPlan";
import { Amenities } from "@/components/Amenities";
import { Gallery } from "@/components/Gallery";
import { WhyInvest } from "@/components/WhyInvest";
import { Testimonials } from "@/components/Testimonials";
import { FAQ } from "@/components/FAQ";
import { FinalCTA } from "@/components/FinalCTA";
import { Footer } from "@/components/Footer";
import { StickyCTA } from "@/components/StickyCTA";

function JsonLdSchemas() {
  const realEstateSchema = {
    "@context": "https://schema.org",
    "@type": ["RealEstateListing", "LocalBusiness"],
    name: PROJECT.name,
    url: "https://arihantnagar.com",
    description:
      "Gated residential plotted colony by Arihant Associates on Ring Road No. 1 (NH-53), Sarona, Raipur. 20 acres, 278 plots of 1,500 sq ft (30 x 50 ft) with built homes, Central Park, Temple, Club Arihant and Sport Arena.",
    telephone: "+91-91834-77533",
    image: "/images/01-hero-drone-colony-park.jpg",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Ring Road No. 1 (NH-53, Mumbai-Kolkata Highway), Sarona",
      addressLocality: "Raipur",
      addressRegion: "Chhattisgarh",
      addressCountry: "IN",
    },
    brand: {
      "@type": "Organization",
      name: PROJECT.developer,
    },
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: PROJECT.faqs.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(realEstateSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
    </>
  );
}

export default function HomePage() {
  return (
    <>
      <JsonLdSchemas />
      <Navbar />
      <main>
        <Hero />
        <StatsStrip />
        <Overview />
        <Location />
        <MasterPlan />
        <Amenities />
        <Gallery />
        <WhyInvest />
        <Testimonials />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
      <StickyCTA />
    </>
  );
}
