import Head from "next/head";
import type { GetServerSideProps } from "next";
import {
  Box,
  Button,
  Card,
  CardContent,
  CardMedia,
  Container,
  Grid,
  Typography,
} from "@mui/material";
import PlayCircleFilledRoundedIcon from "@mui/icons-material/PlayCircleFilledRounded";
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
      high: {
        url: string;
      };

      medium: {
        url: string;
      };

      default: {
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
const DEFAULT_DESCRIPTION =
  "Watch the latest Malenadu travel videos, nature stories, hidden places, and culture updates from Malenaadu.";
const DEFAULT_IMAGE = `${SITE_URL}/logo.png`;

function getVideoSchema(videos: YoutubeVideo[]) {
  return {
    "@context": "https://schema.org",
    "@graph": videos.map((video) => {
      const thumbnail =
        video.snippet.thumbnails.high?.url ||
        video.snippet.thumbnails.medium?.url ||
        video.snippet.thumbnails.default?.url;

      return {
        "@type": "VideoObject",
        name: video.snippet.title,
        description: video.snippet.description || DEFAULT_DESCRIPTION,
        thumbnailUrl: thumbnail ? [thumbnail] : [DEFAULT_IMAGE],
        uploadDate: video.snippet.publishedAt,
        embedUrl: `https://www.youtube.com/embed/${video.id.videoId}`,
        contentUrl: `https://www.youtube.com/watch?v=${video.id.videoId}`,
        publisher: {
          "@type": "Organization",
          name: "Malenaadu",
          url: SITE_URL,
          logo: {
            "@type": "ImageObject",
            url: DEFAULT_IMAGE,
          },
        },
      };
    }),
  };
}

export default function LatestVideos({ videos }: LatestVideosProps) {
  const videoSchema = getVideoSchema(videos);

  if (videos.length === 0) {
    return (
      <>
        <Head>
          <title>Latest Malenadu Travel Videos | Malenaadu</title>
          <meta name="description" content={DEFAULT_DESCRIPTION} />
          <link rel="canonical" href={PAGE_URL} />
          <meta
            property="og:title"
            content="Latest Malenadu Travel Videos | Malenaadu"
          />
          <meta property="og:description" content={DEFAULT_DESCRIPTION} />
          <meta property="og:type" content="website" />
          <meta property="og:url" content={PAGE_URL} />
          <meta property="og:image" content={DEFAULT_IMAGE} />
          <meta name="twitter:card" content="summary_large_image" />
          <meta
            name="twitter:title"
            content="Latest Malenadu Travel Videos | Malenaadu"
          />
          <meta name="twitter:description" content={DEFAULT_DESCRIPTION} />
          <meta name="twitter:image" content={DEFAULT_IMAGE} />
        </Head>

        <Box
          sx={{
            py: 10,
            textAlign: "center",
          }}
        >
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
      </>
    );
  }

  return (
    <>
      <Head>
        <title>Latest Malenadu Travel Videos | Malenaadu</title>
        <meta name="description" content={DEFAULT_DESCRIPTION} />
        <link rel="canonical" href={PAGE_URL} />
        <meta property="og:title" content="Latest Malenadu Travel Videos | Malenaadu" />
        <meta property="og:description" content={DEFAULT_DESCRIPTION} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={PAGE_URL} />
        <meta
          property="og:image"
          content={videos[0]?.snippet.thumbnails.high?.url || DEFAULT_IMAGE}
        />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Latest Malenadu Travel Videos | Malenaadu" />
        <meta name="twitter:description" content={DEFAULT_DESCRIPTION} />
        <meta
          name="twitter:image"
          content={videos[0]?.snippet.thumbnails.high?.url || DEFAULT_IMAGE}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(videoSchema) }}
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
          textAlign="center"
          fontWeight={700}
          gutterBottom
        >
          🎥 Latest Videos
        </Typography>

        <Typography
          textAlign="center"
          color="text.secondary"
          mb={6}
        >
          Watch the latest stories from Malenaadu.
        </Typography>

        <Grid container spacing={4}>
          {videos?.map((video) => (
            <Grid
              item
              xs={12}
              sm={6}
              md={4}
              key={video.id.videoId}
            >
              <motion.div
                whileHover={{
                  y: -10,
                }}
              ><Box
  component="a"
  href={`https://www.youtube.com/watch?v=${video.id.videoId}`}
  target="_blank"
  rel="noopener noreferrer"
  sx={{
    textDecoration: "none",
    color: "inherit",
    display: "block",
  }}
>
                <Card
  sx={{
    height: "100%",
    display: "flex",
    flexDirection: "column",
    overflow: "hidden",
    borderRadius: 4,
    transition: "all .35s ease",
    boxShadow: "0 10px 30px rgba(0,0,0,.08)",
    "&:hover": {
      transform: "translateY(-6px)",
      boxShadow: "0 20px 45px rgba(0,0,0,.16)",
    },
  }}
>
  {/* Thumbnail */}
  <Box
    sx={{
      position: "relative",
      overflow: "hidden",
      cursor: "pointer",
    }}
  >
    <CardMedia
      component="img"
      image={video.snippet.thumbnails.high.url}
      alt={video.snippet.title}
      height="220"
      sx={{
        transition: "transform .4s ease",
        "&:hover": {
          transform: "scale(1.08)",
        },
      }}
    />

    {/* Dark Overlay */}
    <Box
      sx={{
        position: "absolute",
        inset: 0,
        bgcolor: "rgba(0,0,0,.25)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        transition: ".3s",
        "&:hover": {
          bgcolor: "rgba(0,0,0,.35)",
        },
      }}
    >
      <PlayCircleFilledRoundedIcon
        sx={{
          fontSize: 72,
          color: "#fff",
          opacity: 0.95,
        }}
      />
    </Box>
  </Box>

  <CardContent
    sx={{
      display: "flex",
      flexDirection: "column",
      flexGrow: 1,
      p: 3,
    }}
  >
    {/* Title */}
    <Typography
      variant="h6"
      fontWeight={700}
      sx={{
        lineHeight: 1.4,
        minHeight: 60,
        mb: 1,
      }}
    >
      {video.snippet.title}
    </Typography>

    {/* Date */}
    <Typography
      variant="caption"
      color="text.secondary"
      sx={{
        display: "flex",
        alignItems: "center",
        mb: 2,
        fontSize: 13,
      }}
    >
      📅{" "}
      {new Date(video.snippet.publishedAt).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
      })}
    </Typography>

    {/* Description */}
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
      {video?.snippet?.description || "Watch this amazing Malenaadu travel story on our YouTube channel."}
    </Typography>

    {/* Button */}
    <Button
      fullWidth
      variant="contained"
      startIcon={<YouTubeIcon />}
      href={`https://www.youtube.com/watch?v=${video.id.videoId}`}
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
</Box>
              </motion.div>
            </Grid>
          ))}
        </Grid>

        <Box
          mt={8}
          textAlign="center"
        >
          <Button
            variant="contained"
            size="large"
            startIcon={<YouTubeIcon />}
            href="https://www.youtube.com/channel/UCcixb1jlrPIQlrXs3t48whw?sub_confirmation=1"
            target="_blank"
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
            Visit My YouTube Channel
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
