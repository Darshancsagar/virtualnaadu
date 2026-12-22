// Verified, time-sensitive information per place.
//
// Fill an entry in whenever you check a place locally (opening hours, fees,
// permits, road or trail closures). Use the date you actually checked, in
// YYYY-MM-DD form. Places without an entry show "Not yet verified" so visitors
// know to confirm details before travelling.
//
// Example:
// "Jog Falls": {
//   lastVerified: "2026-12-01",
//   closure: null,
//   notes: ["Viewpoint steps are closed during heavy rain."],
//   sources: [{ label: "Forest department", url: "https://example.org" }],
// },

export type PlaceClosure = {
  level: "closed" | "restricted";
  note: string;
  until?: string; // YYYY-MM-DD, optional
};

export type PlaceAdvisory = {
  lastVerified: string;
  closure?: PlaceClosure | null;
  notes?: string[];
  sources?: { label: string; url: string }[];
};

export const placeAdvisories: Record<string, PlaceAdvisory> = {
  // Checked against the official Karnataka Tourism page on 2026-12-22.
  // Kudremukh and Agumbe are not listed yet: the official Forest Department
  // portal doesn't state the permit rules, and the Agumbe restrictions found
  // so far are from news reports, not official orders.
  "Jog Falls": {
    lastVerified: "2026-12-22",
    closure: null,
    notes: [
      "Open daily, 7:30 AM to 9:30 PM.",
      "Entry: ₹20 for Indian visitors, ₹100 for foreign nationals, ₹10 for students aged 6 to 16.",
      "Visits are limited to 2 hours per entry to manage crowds.",
      "During heavy monsoon the base trek is restricted because of high water and slippery paths.",
    ],
    sources: [
      { label: "Karnataka Tourism (official)", url: "https://karnatakatourism.org/en/attractions/jog-falls/" },
    ],
  },
  "Sakrebyle Elephant Camp": {
    lastVerified: "2026-12-22",
    closure: null,
    notes: [
      "The camp is maintained by the Karnataka Forest Department.",
      "The official Karnataka Tourism page does not publish timings or fees. Call the camp or the Forest Department before you travel.",
    ],
    sources: [
      { label: "Karnataka Tourism (official)", url: "https://karnatakatourism.org/en/attractions/sakrebyle-elephant-camp/" },
    ],
  },
};
