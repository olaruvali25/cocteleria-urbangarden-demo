import UrbanGardenSite from "@/components/urban-garden/urban-garden-site";

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "BarOrPub",
  name: "Cocteleria Urban Garden Rooftop Terrace",
  image:
    "https://images.unsplash.com/photo-1521017432531-fbd92d768814?auto=format&fit=crop&w=1400&q=80",
  url: "https://cocteleria-urban-garden.ro",
  telephone: "+40 742 000 000",
  servesCuisine: ["Cocktails", "Small Plates", "Wine"],
  priceRange: "$$",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Strada Memorandumului 21",
    addressLocality: "Cluj-Napoca",
    postalCode: "400114",
    addressCountry: "RO",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: "46.7704",
    longitude: "23.5914",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Thursday", "Friday"],
      opens: "16:00",
      closes: "01:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Saturday"],
      opens: "14:00",
      closes: "02:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Sunday"],
      opens: "14:00",
      closes: "00:00",
    },
  ],
  sameAs: ["https://www.instagram.com/cocteleria.urbangarden"],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />
      <UrbanGardenSite />
    </>
  );
}
