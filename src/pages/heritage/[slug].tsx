import Head from "next/head";
import Link from "next/link";
import type { GetStaticPaths, GetStaticProps } from "next";
import { Box, Breadcrumbs, Button, Chip, Container, Divider, Stack, Typography } from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import PlayCircleFilledIcon from "@mui/icons-material/PlayCircleFilled";
import Footer from "@/components/Footer";
import { HeritageArchiveItem, heritageArchiveItems } from "@/data/heritageArchive";

const SITE_URL = "https://www.malenaadu.in";
type HeritageTopicPageProps = { item: HeritageArchiveItem };

export const getStaticPaths: GetStaticPaths = async () => ({
  paths: heritageArchiveItems.map((item) => ({ params: { slug: item.slug } })),
  fallback: false,
});

export const getStaticProps: GetStaticProps<HeritageTopicPageProps> = async ({ params }) => {
  const item = heritageArchiveItems.find((entry) => entry.slug === params?.slug);
  return item ? { props: { item } } : { notFound: true };
};

export default function HeritageTopicPage({ item }: HeritageTopicPageProps) {
  const pageUrl = SITE_URL + "/heritage/" + item.slug;
  const relatedTopics = heritageArchiveItems
    .filter((entry) => entry.slug !== item.slug && (entry.category === item.category || entry.topics.some((topic) => item.topics.includes(topic))))
    .slice(0, 3);
  const schema = {
    "@context": "https://schema.org", "@type": "Article", headline: item.title,
    description: item.seoDescription, inLanguage: ["en-IN", "kn-IN"],
    mainEntityOfPage: pageUrl, author: { "@type": "Organization", name: "Malenaadu" },
    publisher: { "@type": "Organization", name: "Malenaadu" }, keywords: item.topics.join(", "), about: item.topics,
  };

  return (
    <>
      <Head>
        <title>{item.seoTitle}</title>
        <meta name="description" content={item.seoDescription} />
        <meta name="keywords" content={item.topics.join(", ")} />
        <meta name="robots" content="index, follow" /><link rel="canonical" href={pageUrl} />
        <meta property="og:title" content={item.seoTitle} /><meta property="og:description" content={item.seoDescription} />
        <meta property="og:type" content="article" /><meta property="og:url" content={pageUrl} />
        <meta name="twitter:card" content="summary" /><meta name="twitter:title" content={item.seoTitle} />
        <meta name="twitter:description" content={item.seoDescription} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      </Head>
      <Box sx={{ minHeight: "100vh", background: "#F6FAF5", py: { xs: 5, md: 8 } }}>
        <Container maxWidth="md">
          <Breadcrumbs aria-label="Breadcrumb" sx={{ mb: 3 }}>
            <Link href="/" style={{ color: "inherit" }}>Home</Link>
            <Link href="/heritage-archive" style={{ color: "inherit" }}>Heritage Archive</Link>
            <Typography color="text.primary">{item.title}</Typography>
          </Breadcrumbs>
          <Chip label={item.category} color="primary" sx={{ fontWeight: 700 }} />
          <Typography component="h1" variant="h2" fontWeight={800} sx={{ mt: 2 }}>{item.title}</Typography>
          <Typography component="p" variant="h5" color="primary.main" fontWeight={700} sx={{ mt: 1 }}>{item.kannadaTitle}</Typography>
          <Typography component="p" variant="h6" sx={{ mt: 3, lineHeight: 1.75, color: "text.secondary" }}>{item.introduction}</Typography>
          <Divider sx={{ my: 4 }} />
          <Typography component="h2" variant="h4" fontWeight={800}>What this guide covers</Typography>
          <Typography component="p" sx={{ mt: 2, fontSize: 18, lineHeight: 1.8 }}>{item.summary}</Typography>
          <Typography component="p" sx={{ mt: 2, fontSize: 17, lineHeight: 1.9, color: "text.secondary" }}>{item.kannadaSummary}</Typography>
          <Typography component="h2" variant="h5" fontWeight={800} sx={{ mt: 4 }}>Explore this topic</Typography>
          <Stack direction="row" gap={1} flexWrap="wrap" sx={{ mt: 2 }}>{item.topics.map((topic) => <Chip key={topic} label={topic} />)}</Stack>
          <Box sx={{ mt: 4, p: 3, borderRadius: 3, backgroundColor: "#EAF5E7" }}>
            <Typography component="h2" variant="h6" fontWeight={800}>Research note</Typography>
            <Typography sx={{ mt: 1, lineHeight: 1.7 }}>{item.sourceNote}</Typography>
          </Box>
          <Stack direction={{ xs: "column", sm: "row" }} spacing={2} sx={{ mt: 4 }}>
            <Button component={Link} href={item.relatedDocumentary.url} variant="contained" startIcon={<PlayCircleFilledIcon />}>Watch related documentary</Button>
            <Button component={Link} href="/heritage-archive" variant="outlined" startIcon={<ArrowBackIcon />}>Browse all heritage topics</Button>
          </Stack>
          {relatedTopics.length > 0 && <Box sx={{ mt: 6 }}>
            <Typography component="h2" variant="h5" fontWeight={800}>Related Malenadu guides</Typography>
            <Stack spacing={1.5} sx={{ mt: 2 }}>{relatedTopics.map((topic) => <Link key={topic.slug} href={"/heritage/" + topic.slug} style={{ color: "#1B5E20", fontWeight: 700 }}>{topic.title} →</Link>)}</Stack>
          </Box>}
        </Container>
      </Box>
      <Footer />
    </>
  );
}
