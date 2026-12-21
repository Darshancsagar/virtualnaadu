// JSON-LD Schema utilities for SEO
import { topPlacesToVisit } from "@/data/topPlacesToVisit";

export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Malenaadu",
  alternateName: ["Malenadu Info Adda", "Malenaadu Info Adda"],
  description:
    "Malenaadu - Explore the hidden gems, waterfalls, temples, and scenic spots of Malenadu region in Karnataka.",
  url: "https://www.malenaadu.in",
  logo: "https://www.malenaadu.in/logo.webp",
  email: "everyinformation11@gmail.com",
  areaServed: {
    "@type": "place",
    name: "Malenadu, Karnataka, India",
  },
  sameAs: [
    "https://www.facebook.com/virtualnaadu",
    "https://www.instagram.com/malenaadu_info_adda?igsh=Zmlz0G5iNm9ueHRv",
    "https://www.twitter.com/virtualnaadu",
  ],
};

export const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Malenaadu",
  alternateName: ["Malenadu Info Adda", "Malenaadu Info Adda"],
  url: "https://www.malenaadu.in",
  description:
    "Malenadu Info Adda offers Karnataka travel guides, destination ideas, heritage stories, and Malenadu videos.",
  potentialAction: {
    "@type": "SearchAction",
    target: {
      "@type": "EntryPoint",
      urlTemplate: "https://www.malenaadu.in/places?search={search_term_string}",
    },
    "query-input": "required name=search_term_string",
  },
};

export const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Malenaadu",
  description:
    `Tourism information and travel guides for Malenadu region with ${topPlacesToVisit.length}+ tourist destinations including waterfalls, hill stations, temples, and trekking spots.`,
  image: "https://www.malenaadu.in/imageForProject/malenaadu-hero.png",
  url: "https://www.malenaadu.in",
  telephone: "+91-XXXXXXXXXX",
  email: "everyinformation11@gmail.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Malenadu Region",
    addressLocality: "Karnataka",
    addressCountry: "IN",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: "13.9299",
    longitude: "75.5355",
  },
  areaServed: "Malenadu, Karnataka, India",
  priceRange: "Free",
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "00:00",
      closes: "23:59",
    },
  ],
};

export const breadcrumbSchema = (items: { name: string; url: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((item, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: item.name,
    item: item.url,
  })),
});

export const placeSchema = (place: {
  name: string;
  description: string;
  image: string;
  location: string;
  url: string;
}) => ({
  "@context": "https://schema.org",
  "@type": "Place",
  name: place.name,
  description: place.description,
  image: place.image,
  address: {
    "@type": "PostalAddress",
    addressLocality: place.location,
    addressCountry: "IN",
  },
  url: place.url,
  areaServed: "Malenadu, Karnataka, India",
});

export const touristAttractionSchema = (place: {
  name: string;
  description: string;
  image: string;
  location: string;
  url: string;
}) => ({
  "@context": "https://schema.org",
  "@type": "TouristAttraction",
  name: place.name,
  description: place.description,
  image: place.image,
  address: {
    "@type": "PostalAddress",
    addressLocality: place.location,
    addressCountry: "IN",
  },
  url: place.url,
  areaServed: "Malenadu, Karnataka, India",
});

export const articleSchema = (article: {
  headline: string;
  description: string;
  image: string;
  dateModified: string;
  author: string;
  url: string;
}) => ({
  "@context": "https://schema.org",
  "@type": "Article",
  headline: article.headline,
  description: article.description,
  image: article.image,
  dateModified: article.dateModified,
  author: {
    "@type": "Organization",
    name: article.author,
  },
  url: article.url,
  publisher: {
    "@type": "Organization",
    name: "Malenaadu",
    logo: {
      "@type": "ImageObject",
      url: "https://www.malenaadu.in/logo.webp",
    },
  },
});

export const collectionPageSchema = (collection: {
  name: string;
  description: string;
  url: string;
  image: string;
  numberOfItems: number;
}) => ({
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: collection.name,
  description: collection.description,
  url: collection.url,
  image: collection.image,
  mainEntity: {
    "@type": "Collection",
    name: collection.name,
    numberOfItems: collection.numberOfItems,
  },
});
