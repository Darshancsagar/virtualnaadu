import { useMemo, useState } from "react";
import Head from "next/head";
import Link from "next/link";
import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Container,
  Grid,
  InputAdornment,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import AccountBalanceIcon from "@mui/icons-material/AccountBalance";
import ArticleIcon from "@mui/icons-material/Article";
import LanguageIcon from "@mui/icons-material/Language";
import MapIcon from "@mui/icons-material/Map";
import PlayCircleFilledIcon from "@mui/icons-material/PlayCircleFilled";
import SearchIcon from "@mui/icons-material/Search";
import TimelineIcon from "@mui/icons-material/Timeline";
import VerifiedIcon from "@mui/icons-material/Verified";
import Footer from "@/components/Footer";
import {
  HeritageCategory,
  heritageArchiveItems,
} from "@/data/heritageArchive";

const SITE_URL = "https://www.malenaadu.in";
const PAGE_URL = `${SITE_URL}/heritage-archive`;
const PAGE_TITLE =
  "Malenadu History and Heritage Archive | Malenaadu Knowledge Hub";
const PAGE_DESCRIPTION =
  "Explore the Malenadu History and Heritage Archive with Kannada and English knowledge entries on Keladi Nayakas, Kavaledurga Fort, Linganamakki Dam, Sharavathi, Jog Falls, culture, economy, geography, and nature.";

const categories: Array<"All" | HeritageCategory> = [
  "All",
  "History",
  "Engineering and development",
  "Culture and economy",
  "Geography and nature",
];

const archiveSchema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  url: PAGE_URL,
  inLanguage: ["en-IN", "kn-IN"],
  about: [
    "Malenadu history",
    "Malenadu heritage",
    "Keladi Nayakas",
    "Kavaledurga Fort",
    "Linganamakki Dam",
    "Sharavathi Hydroelectric Project",
    "Jog Falls",
    "Western Ghats",
  ],
  mainEntity: {
    "@type": "ItemList",
    itemListElement: heritageArchiveItems.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.title,
      url: SITE_URL + "/heritage/" + item.slug,
    })),
  },
};

export default function HeritageArchive() {
  const [selectedCategory, setSelectedCategory] =
    useState<(typeof categories)[number]>("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredItems = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();

    return heritageArchiveItems.filter((item) => {
      const matchesCategory =
        selectedCategory === "All" || item.category === selectedCategory;

      const searchableText = [
        item.title,
        item.kannadaTitle,
        item.category,
        item.summary,
        item.kannadaSummary,
        item.relatedDocumentary.title,
        item.topics.join(" "),
      ]
        .join(" ")
        .toLowerCase();

      const matchesSearch =
        normalizedQuery.length === 0 ||
        searchableText.includes(normalizedQuery);

      return matchesCategory && matchesSearch;
    });
  }, [searchQuery, selectedCategory]);

  return (
    <>
      <Head>
        <title>{PAGE_TITLE}</title>
        <meta name="description" content={PAGE_DESCRIPTION} />
        <meta
          name="keywords"
          content="Malenadu history, Malenadu heritage, Malenaadu archive, Keladi Nayakas, Ikkeri, Kavaledurga Fort, Linganamakki Dam, Sharavathi Hydroelectric Project, Jog Falls, Western Ghats, Malenadu culture"
        />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href={PAGE_URL} />
        <meta property="og:title" content={PAGE_TITLE} />
        <meta property="og:description" content={PAGE_DESCRIPTION} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={PAGE_URL} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(archiveSchema) }}
        />
      </Head>

      <Box sx={{ background: "#F6FAF5", minHeight: "100vh" }}>
        <Box
          sx={{
            background: "linear-gradient(135deg, #1B5E20 0%, #2E7D32 100%)",
            color: "white",
            py: { xs: 8, md: 11 },
          }}
        >
          <Container maxWidth="lg">
            <Chip
              icon={<AccountBalanceIcon />}
              label="History and Heritage Archive"
              sx={{
                mb: 3,
                backgroundColor: "rgba(255,255,255,0.16)",
                color: "white",
                border: "1px solid rgba(255,255,255,0.24)",
                "& .MuiChip-icon": { color: "#C8E6C9" },
              }}
            />
            <Typography
              variant="h2"
              component="h1"
              fontWeight={800}
              sx={{ maxWidth: 900, fontSize: { xs: 40, md: 64 } }}
            >
              Malenadu History and Heritage Archive
            </Typography>
            <Typography
              variant="h6"
              sx={{
                maxWidth: 850,
                mt: 3,
                color: "rgba(255,255,255,0.86)",
                lineHeight: 1.7,
              }}
            >
              A searchable knowledge home for Malenaadu documentaries, Kannada
              explanations, English notes, references, historical photographs,
              maps, timelines, and related videos.
            </Typography>
          </Container>
        </Box>

        <Container maxWidth="lg" sx={{ py: 6 }}>
          <Card
            sx={{
              p: { xs: 2, md: 3 },
              mb: 5,
              borderRadius: 3,
              border: "1px solid #DDEFD8",
              boxShadow: "0 12px 32px rgba(27, 94, 32, 0.08)",
            }}
          >
            <Grid container spacing={2} alignItems="center">
              <Grid item xs={12} md={5}>
                <TextField
                  fullWidth
                  label="Search archive"
                  placeholder="Keladi, dam, Jog Falls, coffee..."
                  value={searchQuery}
                  onChange={(event) => setSearchQuery(event.target.value)}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <SearchIcon sx={{ color: "#2E7D32" }} />
                      </InputAdornment>
                    ),
                  }}
                />
              </Grid>
              <Grid item xs={12} md={7}>
                <Stack direction="row" gap={1} flexWrap="wrap">
                  {categories.map((category) => (
                    <Chip
                      key={category}
                      label={category}
                      clickable
                      onClick={() => setSelectedCategory(category)}
                      color={
                        selectedCategory === category ? "primary" : "default"
                      }
                      variant={
                        selectedCategory === category ? "filled" : "outlined"
                      }
                      sx={{ fontWeight: 700 }}
                    />
                  ))}
                </Stack>
              </Grid>
            </Grid>
          </Card>

          <Grid container spacing={4}>
            {filteredItems.map((item) => (
              <Grid item xs={12} md={6} key={item.slug} id={item.slug}>
                <Card
                  sx={{
                    height: "100%",
                    borderRadius: 3,
                    border: "1px solid #DDEFD8",
                    boxShadow: "0 10px 28px rgba(31, 41, 51, 0.08)",
                    overflow: "hidden",
                  }}
                >
                  <CardContent sx={{ p: 3 }}>
                    <Stack direction="row" gap={1} flexWrap="wrap" mb={2}>
                      <Chip label={item.category} color="primary" size="small" />
                      {item.features.kannada && (
                        <Chip
                          icon={<LanguageIcon />}
                          label="Kannada"
                          size="small"
                          variant="outlined"
                        />
                      )}
                      {item.features.english && (
                        <Chip
                          icon={<ArticleIcon />}
                          label="English"
                          size="small"
                          variant="outlined"
                        />
                      )}
                    </Stack>

                    <Typography variant="h5" component="h2" fontWeight={800}>
                      <Link href={"/heritage/" + item.slug} style={{ color: "inherit", textDecoration: "none" }}>
                        {item.title}
                      </Link>
                    </Typography>
                    <Typography
                      variant="h6"
                      component="p"
                      sx={{ mt: 0.5, color: "#2E7D32", fontWeight: 700 }}
                    >
                      {item.kannadaTitle}
                    </Typography>

                    <Typography sx={{ mt: 2, lineHeight: 1.75 }}>
                      {item.summary}
                    </Typography>
                    <Typography
                      sx={{ mt: 2, lineHeight: 1.9, color: "text.secondary" }}
                    >
                      {item.kannadaSummary}
                    </Typography>

                    <Stack direction="row" gap={1} flexWrap="wrap" mt={3}>
                      {item.topics.map((topic) => (
                        <Chip key={topic} label={topic} size="small" />
                      ))}
                    </Stack>

                    <Grid container spacing={1.5} sx={{ mt: 3 }}>
                      <Grid item xs={6}>
                        <FeatureFlag
                          active={item.features.references}
                          label="References"
                          icon={<VerifiedIcon />}
                        />
                      </Grid>
                      <Grid item xs={6}>
                        <FeatureFlag
                          active={item.features.photosOrMaps}
                          label="Photos / maps"
                          icon={<MapIcon />}
                        />
                      </Grid>
                      <Grid item xs={6}>
                        <FeatureFlag
                          active={item.features.timeline}
                          label="Timeline"
                          icon={<TimelineIcon />}
                        />
                      </Grid>
                      <Grid item xs={6}>
                        <FeatureFlag
                          active={item.features.interactiveMap}
                          label="Map ready"
                          icon={<MapIcon />}
                        />
                      </Grid>
                    </Grid>

                    <Box
                      sx={{
                        mt: 3,
                        p: 2,
                        borderRadius: 2,
                        backgroundColor: "#F1F8E9",
                      }}
                    >
                      <Typography variant="subtitle2" fontWeight={800}>
                        Source plan
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {item.sourceNote}
                      </Typography>
                    </Box>

                    <Stack direction="row" gap={1} flexWrap="wrap" sx={{ mt: 3 }}>
                      <Button component={Link} href={"/heritage/" + item.slug} variant="contained" sx={{ fontWeight: 800 }}>
                        Read guide
                      </Button>
                      <Button component={Link} href={item.relatedDocumentary.url} startIcon={<PlayCircleFilledIcon />} sx={{ fontWeight: 800 }}>
                        Documentary
                      </Button>
                    </Stack>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>

          {filteredItems.length === 0 && (
            <Box sx={{ py: 8, textAlign: "center" }}>
              <Typography variant="h5" fontWeight={800}>
                No archive entries found
              </Typography>
              <Typography color="text.secondary" sx={{ mt: 1 }}>
                Try another keyword or category.
              </Typography>
            </Box>
          )}
        </Container>
      </Box>

      <Footer />
    </>
  );
}

function FeatureFlag({
  active,
  label,
  icon,
}: {
  active: boolean;
  label: string;
  icon: React.ReactElement;
}) {
  return (
    <Stack
      direction="row"
      alignItems="center"
      gap={1}
      sx={{
        color: active ? "#1B5E20" : "text.secondary",
        fontSize: 14,
        fontWeight: 700,
      }}
    >
      <Box sx={{ display: "flex", "& svg": { fontSize: 18 } }}>{icon}</Box>
      {label}
    </Stack>
  );
}
