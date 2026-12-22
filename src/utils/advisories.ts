import type { PlaceAdvisory, PlaceClosure } from "@/data/placeAdvisories";

export type PlaceStatus = {
  closure: PlaceClosure | null;
  monsoonCaution: boolean;
  lastVerified: string | null;
  notes: string[];
  sources: { label: string; url: string }[];
};

// June to September: the Malnad monsoon. Falls, trails and ghat roads get dangerous.
const MONSOON_MONTHS = [5, 6, 7, 8]; // zero-based: June=5 ... September=8
const RISKY_CATEGORIES = ["waterfall", "trekking"];

export function getPlaceStatus(
  place: { category?: string },
  advisory: PlaceAdvisory | undefined,
  month: number
): PlaceStatus {
  const isMonsoon = MONSOON_MONTHS.includes(month);
  const risky = !!place.category && RISKY_CATEGORIES.includes(place.category);

  return {
    closure: advisory?.closure ?? null,
    monsoonCaution: isMonsoon && risky,
    lastVerified: advisory?.lastVerified ?? null,
    notes: advisory?.notes ?? [],
    sources: advisory?.sources ?? [],
  };
}
