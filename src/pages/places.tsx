import Head from "next/head";
import Script from "next/script";
import { useRouter } from "next/router";
import { useMemo } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Container, Box, Typography, Grid, Card, CardContent, CardMedia, Button, Chip } from "@mui/material";
import { motion } from "framer-motion";
import { topPlacesToVisit } from "@/data/topPlacesToVisit";
import Link from "next/link";
import { collectionPageSchema, breadcrumbSchema } from "@/utils/schemas";
import ClearIcon from "@mui/icons-material/Clear";

const DEFAULT_PLACE_IMAGE = "/imageForProject/place-placeholder.svg";

export default function Places() {
  const router = useRouter();
  const { search, tag } = router.query;

  const filteredPlaces = useMemo(() => {
    let results = topPlacesToVisit;

    if (search) {
      const searchLower = String(search).toLowerCase();
      const searchNormalized = searchLower.replace(/\s+/g, '');
      
      results = results.filter((place) => {
        // Check with original search term
        const matchName = place.name.toLowerCase().includes(searchLower);
        const matchDesc = place.description.toLowerCase().includes(searchLower);
        const matchKeywords =
          place.searchKeywords &&
          place.searchKeywords.some((keyword) =>
            keyword.toLowerCase().includes(searchLower)
          );
        
        // Check with normalized search term (spaces removed)
        const matchNameNormalized = place.name.toLowerCase().replace(/\s+/g, '').includes(searchNormalized);
        const matchDescNormalized = place.description.toLowerCase().replace(/\s+/g, '').includes(searchNormalized);
        const matchKeywordsNormalized =
          place.searchKeywords &&
          place.searchKeywords.some((keyword) =>
            keyword.toLowerCase().replace(/\s+/g, '').includes(searchNormalized)
          );
        
        return matchName || matchDesc || matchKeywords || matchNameNormalized || matchDescNormalized || matchKeywordsNormalized;
      });
    }

    if (tag) {
      const tagLower = String(tag).toLowerCase();
      results = results.filter(
        (place) => place.tags && place.tags.some((t) => t.toLowerCase() === tagLower)
      );
    }

    return results;
  }, [search, tag]);

  const clearFilters = () => {
    router.push("/places");
  };
  const collectionSchema = collectionPageSchema({
    name: "Tourist Places in Malenadu",
    description: `Explore ${topPlacesToVisit.length} tourist places in Malenadu including Jog Falls, Coorg, Chikmagalur, Kudremukh, and more.`,
    url: "https://www.malenaadu.in/places",
    image: "https://www.malenaadu.in/imageForProject/malenaadu-hero.png",
    numberOfItems: topPlacesToVisit.length,
  });

  const breadcrumbs = breadcrumbSchema([
    { name: "Home", url: "https://www.malenaadu.in" },
    { name: "Places", url: "https://www.malenaadu.in/places" },
  ]);

  return (
    <>
      <Head>
        <title>Places to Visit in Malenadu | Malenaadu - Tourist Destinations</title>
        <Script
          id="collection-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }}
        />
        <Script
          id="breadcrumb-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }}
        />
        <meta
          name="description"
          content={`Explore ${topPlacesToVisit.length} tourist places in Malenadu - Jog Falls, Agumbe, Kudremukh, Coorg, Sakrebyle & more. Get detailed information, directions, and travel guides.`}
        />
        <meta 
          name="keywords" 
          content="places to visit Malenadu, tourist destinations Karnataka, Jog Falls, Coorg, Chikmagalur, Kudremukh, Agumbe, Dandeli, Hemavati, Nandi Hills, waterfalls in Karnataka"
        />
        <meta name="robots" content="index, follow" />
        <meta name="author" content="Malenaadu" />
        <meta property="og:title" content="Places to Visit in Malenadu | Malenaadu" />
        <meta
          property="og:description"
          content={`Discover ${topPlacesToVisit.length} must-visit places in Malenadu region with detailed information about attractions, activities, and travel guides.`}
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://www.malenaadu.in/places" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      {/* Hero Section */}
      <Box
        sx={{
          background: "linear-gradient(135deg, #2E7D32 0%, #1B5E20 100%)",
          color: "white",
          py: 8,
          textAlign: "center",
        }}
      >
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Typography variant="h3" component="h1" className="font-bold mb-4">
              🌿 Explore Places in Malenadu
            </Typography>
            <Typography variant="h6" className="text-center mx-auto">
              {search || tag
                ? `Showing ${filteredPlaces.length} place${filteredPlaces.length !== 1 ? "s" : ""} ${search ? `matching "${search}"` : `"${tag}" places`}`
                : `Discover ${topPlacesToVisit.length} spectacular destinations across Karnataka's Western Ghats region`}
            </Typography>
          </motion.div>
        </Container>
      </Box>

      {/* Active Filters Display */}
      {(search || tag) && (
        <Box className="bg-green-50 border-b-2 border-green-200 py-4">
          <Container>
            <Box className="flex items-center justify-between gap-4 flex-wrap">
              <Box className="flex items-center gap-2 flex-wrap">
                <Typography className="text-gray-700 font-medium">Active Filters:</Typography>
                {search && (
                  <Chip
                    label={`Search: ${search}`}
                    onDelete={clearFilters}
                    sx={{
                      backgroundColor: "#A5D6A7",
                      color: "#1B5E20",
                      fontWeight: 600,
                    }}
                  />
                )}
                {tag && (
                  <Chip
                    label={`Category: ${tag}`}
                    onDelete={clearFilters}
                    sx={{
                      backgroundColor: "#A5D6A7",
                      color: "#1B5E20",
                      fontWeight: 600,
                    }}
                  />
                )}
              </Box>
              <Button
                size="small"
                startIcon={<ClearIcon />}
                onClick={clearFilters}
                sx={{
                  color: "#2E7D32",
                  fontWeight: 600,
                  "&:hover": { backgroundColor: "#E8F5E9" },
                }}
              >
                Clear All
              </Button>
            </Box>
          </Container>
        </Box>
      )}

      {/* Places Grid */}
      <Container className="py-16">
        {filteredPlaces.length === 0 ? (
          <Box className="text-center py-12">
            <Typography variant="h5" className="text-gray-700 mb-4">
              No places found matching your search
            </Typography>
            <Button
              variant="contained"
              onClick={clearFilters}
              sx={{
                backgroundColor: "#2E7D32",
                "&:hover": { backgroundColor: "#1B5E20" },
              }}
            >
              View All Places
            </Button>
          </Box>
        ) : (
          <Grid container spacing={4}>
            {filteredPlaces.map((place, index) => (
            <Grid item xs={12} sm={6} md={4} key={place.name}>
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.1,
                  ease: "easeOut",
                }}
                whileHover={{ y: -10 }}
              >
                <Link href={`/place/${place.name}`} style={{ textDecoration: "none" }}>
                  <Card
                    className="hover:shadow-2xl transition-all duration-300 cursor-pointer h-full overflow-hidden border border-green-100"
                    sx={{
                      background: "linear-gradient(135deg, #F1F8E9 0%, #FFFFFF 100%)",
                      borderRadius: 3,
                    }}
                  >
                    <Box className="relative h-48 overflow-hidden group">
                      <CardMedia
                        component="img"
                        image={place.image || DEFAULT_PLACE_IMAGE}
                        alt={`${place.name} - Tourist Place in Malenadu`}
                        onError={(event) => { event.currentTarget.src = DEFAULT_PLACE_IMAGE; }}
                        sx={{
                          height: "100%",
                          width: "100%",
                          objectFit: "cover",
                          transition: "transform 0.4s ease",
                          transform: "scale(1)",
                          "&:hover": {
                            transform: "scale(1.1)",
                          },
                        }}
                      />
                      <Box className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                    </Box>
                    <CardContent>
                      <Typography
                        variant="h6"
                        className="font-semibold text-green-700 mb-2"
                      >
                        {place.name}
                      </Typography>
                      <Typography variant="body2" color="text.secondary" className="mb-3 line-clamp-2">
                        {place.description}
                      </Typography>
                      <Button
                        size="small"
                        sx={{
                          color: "#2E7D32",
                          fontWeight: 600,
                          "&:hover": {
                            backgroundColor: "#E8F5E9",
                          }
                        }}
                      >
                        View Details →
                      </Button>
                    </CardContent>
                  </Card>
                </Link>
              </motion.div>
            </Grid>
            ))}
          </Grid>
        )}
      </Container>

      <Footer />
    </>
  );
}
