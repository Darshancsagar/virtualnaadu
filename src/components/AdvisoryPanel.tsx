import { useEffect, useState } from "react";
import { Alert, Box, Chip, Container, Link as MuiLink, Stack, Typography } from "@mui/material";
import ReportProblemIcon from "@mui/icons-material/ReportProblem";
import VerifiedIcon from "@mui/icons-material/Verified";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import { placeAdvisories } from "@/data/placeAdvisories";
import { getPlaceStatus } from "@/utils/advisories";
import { brand } from "@/styles/brand";

type Props = {
  place: { name: string; category?: string };
};

const formatDate = (iso: string) => {
  const date = new Date(`${iso}T00:00:00`);
  return Number.isNaN(date.getTime())
    ? iso
    : date.toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
};

export default function AdvisoryPanel({ place }: Props) {
  // The month is read after mount so server and browser render the same markup.
  const [month, setMonth] = useState<number | null>(null);
  useEffect(() => {
    setMonth(new Date().getMonth());
  }, []);

  const status = getPlaceStatus(place, placeAdvisories[place.name], month ?? -1);
  const closed = status.closure?.level === "closed";
  const restricted = status.closure?.level === "restricted";

  return (
    <Container className="relative z-40 -mt-8 mb-0">
      <Box
        sx={{
          bgcolor: brand.surface,
          borderRadius: 3,
          boxShadow: 3,
          p: { xs: 2.5, md: 3 },
          borderLeft: `6px solid ${closed ? "#C62828" : restricted || status.monsoonCaution ? brand.accent : brand.primary}`,
        }}
      >
        <Stack direction="row" spacing={1} useFlexGap flexWrap="wrap" alignItems="center" sx={{ mb: 1.5 }}>
          {closed && <Chip icon={<ReportProblemIcon />} color="error" label="Closed" sx={{ fontWeight: 700 }} />}
          {restricted && (
            <Chip icon={<ReportProblemIcon />} label="Restricted access" sx={{ fontWeight: 700, bgcolor: "#FFE082", color: "#4E342E" }} />
          )}
          {status.monsoonCaution && (
            <Chip icon={<ReportProblemIcon />} label="Monsoon caution" sx={{ fontWeight: 700, bgcolor: "#FFE082", color: "#4E342E" }} />
          )}
          {!closed && !restricted && !status.monsoonCaution && status.lastVerified && (
            <Chip icon={<VerifiedIcon />} label="No closure on record" sx={{ fontWeight: 600, bgcolor: brand.primaryTint, color: brand.primaryDark }} />
          )}
          {!status.lastVerified && (
            <Chip icon={<InfoOutlinedIcon />} label="Status not yet verified" sx={{ fontWeight: 600, bgcolor: "#ECEFF1", color: "#37474F" }} />
          )}
        </Stack>

        {status.closure && (
          <Alert severity={closed ? "error" : "warning"} sx={{ mb: 2 }}>
            {status.closure.note}
            {status.closure.until && ` (until ${formatDate(status.closure.until)})`}
          </Alert>
        )}

        {status.monsoonCaution && (
          <Typography variant="body2" sx={{ mb: 1.5, color: "text.primary" }}>
            It is monsoon season (June to September). Falls, viewpoints and trails can be slippery and dangerous after heavy rain. Check local advisories before you go.
          </Typography>
        )}

        {status.notes.length > 0 && (
          <Box component="ul" sx={{ pl: 2.5, m: 0, mb: 1.5, color: "text.secondary" }}>
            {status.notes.map((note) => (
              <li key={note}>
                <Typography variant="body2" component="span">{note}</Typography>
              </li>
            ))}
          </Box>
        )}

        <Stack direction="row" spacing={1} alignItems="flex-start" sx={{ color: "text.secondary" }}>
          {status.lastVerified ? (
            <VerifiedIcon fontSize="small" sx={{ color: brand.primary, mt: 0.2 }} />
          ) : (
            <InfoOutlinedIcon fontSize="small" sx={{ color: brand.accent, mt: 0.2 }} />
          )}
          <Typography variant="body2">
            {status.lastVerified
              ? `Last verified on ${formatDate(status.lastVerified)}.`
              : "Not yet verified. Confirm opening hours, fees and permits locally before you travel."}
          </Typography>
        </Stack>

        {status.sources.length > 0 && (
          <Typography variant="body2" sx={{ mt: 1.5 }}>
            Official sources:{" "}
            {status.sources.map((s, i) => (
              <span key={s.url}>
                {i > 0 && " · "}
                <MuiLink href={s.url} target="_blank" rel="noopener noreferrer" underline="hover">
                  {s.label}
                </MuiLink>
              </span>
            ))}
          </Typography>
        )}
      </Box>
    </Container>
  );
}
