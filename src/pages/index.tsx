import Head from "next/head";
import Script from "next/script";
import Navbar from "@/components/Navbar";
import HomePage from "@/components/HomePage";
import Footer from "@/components/Footer";
import { organizationSchema, localBusinessSchema, breadcrumbSchema, websiteSchema } from "@/utils/schemas";

export default function Home() {
  const breadcrumbs = breadcrumbSchema([
    { name: "Home", url: "https://www.malenaadu.in" },
  ]);

  return (
    <>
      <Head>
        <title>Malenadu Info Adda | Karnataka Travel Guides & Places</title>
        <Script
          id="organization-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <Script
          id="local-business-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
        <Script
          id="website-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
        <Script
          id="breadcrumb-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }}
        />
        <meta name="google-site-verification" content="Re11hYAbsP5ClYwY4cVhtQYREcF7Eni7oodXbgiqfRo" />
        <meta
          name="description"
          content="Malenadu Info Adda is your guide to Karnataka's Malenadu region: waterfalls, temples, trekking, heritage stories, travel ideas and places to visit in the Western Ghats."
        />
        <meta name="keywords" content="Malenadu Info Adda, Malenaadu Info Adda, Malenadu, Karnataka Tourism, Hill Stations, Waterfalls, Trekking in Western Ghats, Chikmagalur, Agumbe, Kudremukh, Coorg, Jog Falls, Tourist Places in Karnataka, Malnad Road Trip, Travel Guide" />
        <meta name="robots" content="index, follow" />
        <meta name="author" content="Malenaadu" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="charset" content="UTF-8" />
        <meta name="language" content="English" />
        <meta name="google-site-verification" content="LvDheSWSRWD8zobm_SNg4V6LjkwuLm0XgMUNpjuMcq8" />
        <meta property="og:title" content="Malenadu Info Adda | Karnataka Travel Guides & Places" />
        <meta
          property="og:description"
          content="Discover Malenadu's waterfalls, hills, heritage and travel ideas with Malenadu Info Adda."
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://www.malenaadu.in" />
        <meta property="og:image" content="/images/malenadu-og-image.jpg" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Malenadu Info Adda | Karnataka Travel Guides & Places" />
        <meta name="twitter:description" content="Explore Malenadu's destinations, heritage and travel ideas in Karnataka." />
      </Head>
      <HomePage />
      <Footer/>
    </>
  );
}
