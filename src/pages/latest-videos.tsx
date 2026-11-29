import Head from "next/head";
import type { GetServerSideProps } from "next";
import {
  Box,
  Button,
  Card,
  CardContent,
  Container,
  Grid,
  Typography,
} from "@mui/material";
import YouTubeIcon from "@mui/icons-material/YouTube";
import { motion } from "framer-motion";

interface YoutubeVideo {
  id: {
    videoId: string;
  };
  snippet: {
    title: string;
    publishedAt: string;
    description: string;
    thumbnails: {
      high?: {
        url: string;
      };
      medium?: {
        url: string;
      };
      default?: {
        url: string;
      };
    };
  };
}

interface LatestVideosProps {
  videos: YoutubeVideo[];
}

const SITE_URL = "https://www.malenaadu.in";
const PAGE_URL = `${SITE_URL}/latest-videos`;
const CHANNEL_URL =
  "https://www.youtube.com/channel/UCcixb1jlrPIQlrXs3t48whw?sub_confirmation=1";
const PAGE_TITLE = "Malenaadu Info Adda Videos | Latest Malenadu Travel Videos";
const DEFAULT_DESCRIPTION =
  "Watch Malenaadu Info Adda videos with the latest Malenadu travel stories, nature updates, hidden places, culture, and local information from Malenaadu.";
const SEO_KEYWORDS =
  "Malenaadu Info Adda, Malenadu Info Adda, Malenaadu videos, Malenadu videos, Malenaadu travel videos, Malenadu information, Malenaadu tourist places, Malenadu nature stories";
const DEFAULT_IMAGE = `${SITE_URL}/logo.png`;

function getThumbnail(video: YoutubeVideo) {
  return (
    video.snippet.thumbnails.high?.url ||
    video.snippet.thumbnails.medium?.url ||
    video.snippet.thumbnails.default?.url ||
    DEFAULT_IMAGE
  );
}

function getVideoUrl(videoId: string) {
  return `https://www.youtube.com/watch?v=${videoId}`;
}

function getEmbedUrl(videoId: string) {
  return `https://www.youtube.com/embed/${videoId}`;
}

function getSchema(videos: YoutubeVideo[]) {
  const videoObjects = videos.map((video) => ({
    "@type": "VideoObject",
    name: video.snippet.title,
    description: video.snippet.description || DEFAULT_DESCRIPTION,
    thumbnailUrl: [getThumbnail(video)],
    uploadDate: video.snippet.publishedAt,
    embedUrl: getEmbedUrl(video.id.videoId),
    contentUrl: getVideoUrl(video.id.videoId),
    publisher: {
      "@type": "Organization",
      name: "Malenaadu",
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        url: DEFAULT_IMAGE,
      },
    },
  }));

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        name: PAGE_TITLE,
        alternateName: [
          "Malenaadu Info Adda",
          "Malenadu Info Adda",
          "Latest Malenaadu Videos",
        ],
        description: DEFAULT_DESCRIPTION,
        url: PAGE_URL,
        keywords: SEO_KEYWORDS,
        inLanguage: "en-IN",
        mainEntity: {
          "@type": "ItemList",
          itemListElement: videos.map((video, index) => ({
            "@type": "ListItem",
            position: index + 1,
            url: getVideoUrl(video.id.videoId),
            name: video.snippet.title,
          })),
        },
      },
      ...videoObjects,
    ],
  };
}

export default function LatestVideos({ videos }: LatestVideosProps) {
  const schema = getSchema(videos);
  const socialImage = videos[0] ? getThumbnail(videos[0]) : DEFAULT_IMAGE;

  return (
    <>
      <Head>
        <title>{PAGE_TITLE}</title>
        <meta name="description" content={DEFAULT_DESCRIPTION} />
        <meta name="keywords" content={SEO_KEYWORDS} />
        <meta name="robots" content="index, follow" />
        <meta name="author" content="Malenaadu" />
        <link rel="canonical" href={PAGE_URL} />
        <meta property="og:title" content={PAGE_TITLE} />
        <meta property="og:description" content={DEFAULT_DESCRIPTION} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={PAGE_URL} />
        <meta property="og:image" content={socialImage} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={PAGE_TITLE} />
        <meta name="twitter:description" content={DEFAULT_DESCRIPTION} />
        <meta name="twitter:image" content={socialImage} />
        {videos.map((video) => (
          <meta
            key={video.id.videoId}
            property="og:video"
            content={getEmbedUrl(video.id.videoId)}
          />
        ))}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      </Head>

      <Box
        sx={{
          py: 10,
          background: "#F6FAF5",
        }}
      >
        <Container maxWidth="lg">
          <Typography
            variant="h3"
            component="h1"
            textAlign="center"
            fontWeight={700}
            gutterBottom
          >
            Malenaadu Info Adda Videos
          </Typography>

          <Typography textAlign="center" color="text.secondary" mb={6}>
            Watch the latest Malenaadu Info Adda videos, Malenadu travel
            stories, nature updates, hidden places, and local information
            directly on this page.
          </Typography>

          {videos.length === 0 ? (
            <Box sx={{ py: 8, textAlign: "center" }}>
              <Typography variant="h5" fontWeight={600} gutterBottom>
                Unable to load videos
              </Typography>

              <Typography color="text.secondary">
                Something went wrong. Please try again later.
              </Typography>

              <Button variant="contained" sx={{ mt: 3 }} href="/latest-videos">
                Retry
              </Button>
            </Box>
          ) : (
            <Grid container spacing={4}>
              {videos.map((video) => (
                <Grid item xs={12} md={6} key={video.id.videoId}>
                  <motion.div whileHover={{ y: -8 }}>
                    <Card
                      sx={{
                        height: "100%",
                        display: "flex",
                        flexDirection: "column",
                        overflow: "hidden",
                        borderRadius: 3,
                        border: "1px solid #DDEFD8",
                        boxShadow: "0 10px 30px rgba(27, 94, 32, 0.08)",
                        transition: "all .35s ease",
                        "&:hover": {
                          boxShadow: "0 20px 45px rgba(27, 94, 32, 0.16)",
                        },
                      }}
                    >
                      <Box
                        sx={{
                          position: "relative",
                          aspectRatio: "16 / 9",
                          backgroundColor: "#0F172A",
                        }}
                      >
                        <Box
                          component="iframe"
                          src={`${getEmbedUrl(video.id.videoId)}?rel=0`}
                          title={video.snippet.title}
                          loading="lazy"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                          allowFullScreen
                          sx={{
                            position: "absolute",
                            inset: 0,
                            width: "100%",
                            height: "100%",
                            border: 0,
                          }}
                        />
                      </Box>

                      <CardContent
                        sx={{
                          display: "flex",
                          flexDirection: "column",
                          flexGrow: 1,
                          p: 3,
                        }}
                      >
                        <Typography
                          variant="h6"
                          component="h2"
                          fontWeight={700}
                          sx={{ lineHeight: 1.4, mb: 1 }}
                        >
                          {video.snippet.title}
                        </Typography>

                        <Typography
                          variant="caption"
                          color="text.secondary"
                          sx={{ mb: 2, fontSize: 13 }}
                        >
                          Published{" "}
                          {new Date(video.snippet.publishedAt).toLocaleDateString(
                            "en-IN",
                            {
                              day: "numeric",
                              month: "short",
                              year: "numeric",
                            }
                          )}
                        </Typography>

                        <Typography
                          variant="body2"
                          color="text.secondary"
                          sx={{
                            flexGrow: 1,
                            lineHeight: 1.7,
                            display: "-webkit-box",
                            WebkitLineClamp: 3,
                            WebkitBoxOrient: "vertical",
                            overflow: "hidden",
                            mb: 3,
                          }}
                        >
                          {video.snippet.description ||
                            "Watch this Malenaadu travel story on our YouTube channel."}
                        </Typography>

                        <Button
                          fullWidth
                          variant="contained"
                          startIcon={<YouTubeIcon />}
                          href={getVideoUrl(video.id.videoId)}
                          target="_blank"
                          rel="noopener noreferrer"
                          sx={{
                            mt: "auto",
                            py: 1.4,
                            borderRadius: "999px",
                            bgcolor: "#FF0000",
                            fontWeight: 700,
                            textTransform: "none",
                            fontSize: 15,
                            "&:hover": {
                              bgcolor: "#D50000",
                            },
                          }}
                        >
                          Watch on YouTube
                        </Button>
                      </CardContent>
                    </Card>
                  </motion.div>
                </Grid>
              ))}
            </Grid>
          )}

          <Box mt={8} textAlign="center">
            <Button
              variant="contained"
              size="large"
              startIcon={<YouTubeIcon />}
              href={CHANNEL_URL}
              target="_blank"
              rel="noopener noreferrer"
              sx={{
                bgcolor: "#FF0000",
                px: 5,
                py: 1.5,
                borderRadius: "999px",
                "&:hover": {
                  bgcolor: "#D50000",
                },
              }}
            >
              Visit Our YouTube Channel
            </Button>
          </Box>
        </Container>
      </Box>
    </>
  );
}

export const getServerSideProps: GetServerSideProps<
  LatestVideosProps
> = async () => {
  try {
    const apiKey = process.env.YOUTUBE_API_KEY;
    const channelId = process.env.YOUTUBE_CHANNEL_ID;

    if (!apiKey || !channelId) {
      return {
        props: {
          videos: [],
        },
      };
    }

    const url =
      `https://www.googleapis.com/youtube/v3/search` +
      `?key=${apiKey}` +
      `&channelId=${channelId}` +
      `&part=snippet,id` +
      `&order=date` +
      `&maxResults=12` +
      `&type=video`;

    const response = await fetch(url);

    if (!response.ok) {
      return {
        props: {
          videos: [],
        },
      };
    }

    const data = await response.json();

    return {
      props: {
        videos: data.items || [],
      },
    };
  } catch (error) {
    console.error(error);

    return {
      props: {
        videos: [],
      },
    };
  }
};
