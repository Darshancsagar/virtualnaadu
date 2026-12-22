import { useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  CardMedia,
  Chip,
  CircularProgress,
  Container,
  Grid,
  Stack,
  Typography,
} from "@mui/material";
import MyLocationIcon from "@mui/icons-material/MyLocation";
import PlaceIcon from "@mui/icons-material/Place";
import { topPlacesToVisit } from "@/data/topPlacesToVisit";
import { closestTo, formatDistance } from "@/utils/geo";
import { brand } from "@/styles/brand";

const DEFAULT_PLACE_IMAGE = "/imageForProject/place-placeholder.svg";

type Props = {
  place: { name: string; latitude: number; longitude: number };
};

type UserPosition = { latitude: number; longitude: number };

export default function NearbyPlaces({ place }: Props) {
  const [userPos, setUserPos] = useState<UserPosition | null>(null);
  const [locating, setLocating] = useState(false);
  const [geoError, setGeoError] = useState<string | null>(null);

  // Distances from this place (default view) or from the visitor (after "Near me").
  const results = useMemo(() => {
    if (userPos) {
      return closestTo(userPos, topPlacesToVisit, 6);
    }
    return closestTo(place, topPlacesToVisit, 4, (p) => p.name === place.name);
  }, [userPos, place]);

  const useMyLocation = () => {
    setGeoError(null);

    if (typeof window === "undefined" || !("geolocation" in navigator)) {
      setGeoError("Your browser doesn't support location. Showing places near this destination instead.");
      return;
    }

    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setUserPos({ latitude: pos.coords.latitude, longitude: pos.coords.longitude });
        setLocating(false);
      },
      (err) => {
        setLocating(false);
        setGeoError(
          err.code === err.PERMISSION_DENIED
            ? "Location access was blocked. You can allow it in your browser settings and try again."
            : "We couldn't get your location right now. Please try again."
        );
      },
      { enableHighAccuracy: false, timeout: 10000, maximumAge: 10 * 60 * 1000 }
    );
  };

  return (
    <Box sx={{ bgcolor: "rgba(255,255,255,0.6)", py: { xs: 8, md: 10 }, borderTop: `1px solid ${brand.primaryTint}` }}>
      <Container>
        <Box sx={{ textAlign: "center", mb: { xs: 4, md: 5 } }}>
          <Typography
            variant="h5"
            component="h2"
            sx={{ fontWeight: 700, color: brand.primaryDark, mb: 1, fontSize: { xs: "1.4rem", md: "1.75rem" } }}
          >
            {userPos ? "Closest places to you" : `Nearby places to ${place.name}`}
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
            {userPos
              ? "Distances are straight-line, from your current location."
              : "Distances are straight-line, from this destination."}
          </Typography>

          <Stack direction={{ xs: "column", sm: "row" }} spacing={1.5} justifyContent="center" alignItems="center">
            <Button
              variant="contained"
              onClick={useMyLocation}
              disabled={locating}
              startIcon={locating ? <CircularProgress size={18} color="inherit" /> : <MyLocationIcon />}
              sx={{
                backgroundColor: brand.primary,
                color: "white",
                minHeight: 44,
                px: 3,
                borderRadius: 3,
                textTransform: "none",
                fontWeight: 600,
                width: { xs: "100%", sm: "auto" },
                "&:hover": { backgroundColor: brand.primaryDark },
              }}
            >
              {locating ? "Finding you..." : userPos ? "Update my location" : "Near me"}
            </Button>
            {userPos && (
              <Button
                variant="outlined"
                onClick={() => setUserPos(null)}
                sx={{
                  minHeight: 44,
                  px: 3,
                  borderRadius: 3,
                  textTransform: "none",
                  fontWeight: 600,
                  borderColor: brand.primary,
                  color: brand.primary,
                  width: { xs: "100%", sm: "auto" },
                }}
              >
                Show nearby places instead
              </Button>
            )}
          </Stack>

          {geoError && (
            <Alert severity="info" sx={{ mt: 3, textAlign: "left", maxWidth: 560, mx: "auto" }}>
              {geoError}
            </Alert>
          )}
        </Box>

        <Grid container spacing={{ xs: 2, md: 3 }}>
          {results.map((item, idx) => (
            <Grid item xs={12} sm={6} md={userPos ? 4 : 3} key={item.name}>
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                style={{ height: "100%" }}
              >
                <Link href={`/place/${encodeURIComponent(item.name)}`} style={{ textDecoration: "none", color: "inherit" }}>
                  <Card
                    sx={{
                      height: "100%",
                      borderRadius: 3,
                      overflow: "hidden",
                      transition: "transform 0.2s ease, box-shadow 0.2s ease",
                      "&:hover": { transform: "translateY(-4px)", boxShadow: 6 },
                      "&:focus-visible": { outline: `3px solid ${brand.primary}`, outlineOffset: 2 },
                    }}
                  >
                    <CardMedia
                      component="img"
                      height="150"
                      image={item.image || DEFAULT_PLACE_IMAGE}
                      alt={item.name}
                      loading="lazy"
                      onError={(event: React.SyntheticEvent<HTMLImageElement>) => {
                        event.currentTarget.src = DEFAULT_PLACE_IMAGE;
                      }}
                      sx={{ objectFit: "cover" }}
                    />
                    <CardContent sx={{ p: 2.5 }}>
                      <Typography variant="h6" component="h3" sx={{ fontWeight: 700, fontSize: "1.05rem", color: brand.primaryDark, mb: 1 }}>
                        {item.name}
                      </Typography>
                      <Chip
                        size="small"
                        icon={<PlaceIcon />}
                        label={`${formatDistance(item.distanceKm)} ${userPos ? "away" : "from here"}`}
                        sx={{ backgroundColor: brand.primaryTint, color: brand.primaryDark, fontWeight: 600 }}
                      />
                    </CardContent>
                  </Card>
                </Link>
              </motion.div>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
