import type { PilotProduct } from "@/features/pilot-catalog";

export const ownerObservations: Record<
  string,
  NonNullable<PilotProduct["ownerObservation"]>
> = {
  B0CHNL1JYB: {
    variant: "Black, 2 Pack",

    observedOn: "2026-11-27",
    source: "owner_visual_review",
    brand: "Kitstorack",
    clpAsin: "B0CHNL1JYB",
    destinationUrl: "https://www.amazon.com/clp/B0CHNL1JYB",
    destinationVerifiedAt: "2026-11-27T00:00:00.000Z",
  },
  B0CFQFMC4F: {
    variant: "White, 2 Pack",

    observedOn: "2026-11-27",
    source: "owner_visual_review",
    brand: "REALINN",
    clpAsin: "B0CFQFMC4F",
    destinationUrl: "https://www.amazon.com/clp/B0CFQFMC4F",
    destinationVerifiedAt: "2026-11-27T00:00:00.000Z",
  },
  B0BZCTXKPZ: {
    variant: "Clear, Large, 4 Pack",

    observedOn: "2026-11-27",
    source: "owner_visual_review",
    brand: "Vtopmart",
    clpAsin: "B0BZCTXKPZ",
    destinationUrl: "https://www.amazon.com/clp/B0BZCTXKPZ",
    destinationVerifiedAt: "2026-11-27T00:00:00.000Z",
  },
  B09PFY63JQ: {
    variant: "Rustic Brown, 23.6 inch",

    observedOn: "2026-11-27",
    source: "owner_visual_review",
    brand: "SUPERJARE",
    clpAsin: "B09PFY63JQ",
    destinationUrl: "https://www.amazon.com/clp/B09PFY63JQ",
    destinationVerifiedAt: "2026-11-27T00:00:00.000Z",
  },
  B0BNQ56MH5: {
    variant: "White, 2 Pack",

    observedOn: "2026-11-27",
    source: "owner_visual_review",
    brand: "Delamu",
    clpAsin: "B0BNQ56MH5",
    destinationUrl: "https://www.amazon.com/clp/B0BNQ56MH5",
    destinationVerifiedAt: "2026-11-27T00:00:00.000Z",
  },
  B08BQBNXSQ: {
    variant: "Clear, 4 Pack",

    observedOn: "2026-11-27",
    source: "owner_visual_review",
    brand: "ClearSpace",
    clpAsin: "B08BQBNXSQ",
    destinationUrl: "https://www.amazon.com/clp/B08BQBNXSQ",
    destinationVerifiedAt: "2026-11-27T00:00:00.000Z",
  },
  B0FJ2BRTT6: {
    variant: "White, 2 Pack",

    observedOn: "2026-11-27",
    source: "owner_visual_review",
    brand: "Magheo",
    clpAsin: "B0FJ2BRTT6",
    destinationUrl: "https://www.amazon.com/clp/B0FJ2BRTT6",
    destinationVerifiedAt: "2026-11-27T00:00:00.000Z",
  },
  B0C3D58X1B: {
    variant: "Black, 10 Dividers",

    observedOn: "2026-11-27",
    source: "owner_visual_review",
    brand: "MUDEELA",
    clpAsin: "B0C3D58X1B",
    destinationUrl: "https://www.amazon.com/clp/B0C3D58X1B",
    destinationVerifiedAt: "2026-11-27T00:00:00.000Z",
  },
  B094JBXLWM: {
    variant: "Black, 14 Dividers",

    observedOn: "2026-11-27",
    source: "owner_visual_review",
    brand: "Housolution",
    clpAsin: "B094JBXLWM",
    destinationUrl: "https://www.amazon.com/clp/B094JBXLWM",
    destinationVerifiedAt: "2026-11-27T00:00:00.000Z",
  },
  B0CSPKSCP2: {
    variant: "Dark Gray, 22 x 34 inch",

    observedOn: "2026-11-27",
    source: "owner_visual_review",
    brand: "Winisok",
    clpAsin: "B0CSPKSCP2",
    destinationUrl: "https://www.amazon.com/clp/B0CSPKSCP2",
    destinationVerifiedAt: "2026-11-27T00:00:00.000Z",
  },
};

export const commissionReference = {
  source:
    "https://affiliate-program.amazon.com/help/node/topic/GRXPHT8U84RAYDXZ",
  percentages: { Kitchen: 4.5, Home: 3, Furniture: 3, "Home Improvement": 3 },
} as const;

export const pilotDescriptions: Readonly<Record<string, string>> = {
  B0CHNL1JYB:
    "A black two-pack of under-sink organizers to consider when planning separate storage zones beneath a sink. Compare the listing dimensions with the clear space around the plumbing.",
  B0CFQFMC4F:
    "A white two-pack of L-shaped under-sink organizers to consider for cabinets with uneven clearance around the drain. Check the orientation against your cabinet layout before ordering.",
  B0BZCTXKPZ:
    "A four-pack of clear, large stackable storage drawers for grouping small household items. Check the height of the stack and the space needed to pull each drawer open.",
  B09PFY63JQ:
    "A rustic brown kitchen baker’s rack shown in the 23.6-inch variant. Compare the listing measurements and installation instructions with the floor space you plan to use.",
  B0BNQ56MH5:
    "A white two-pack of two-tier organizers for planning storage below a sink. Check the clearance between tiers and above the unit against the items you intend to store.",
  B08BQBNXSQ:
    "A four-pack of clear storage bins for grouping pantry staples by use. Measure shelf depth and check that a loaded bin can be lifted out comfortably.",
  B0FJ2BRTT6:
    "A white two-pack of expandable lid organizers to consider for upright lid storage. Compare the usable cabinet width and the height of your largest lid before buying.",
  B0C3D58X1B:
    "A black expandable pot lid organizer shown in the ten-divider variant. Check the spacing you need for your lid handles and the clearance available above the organizer.",
  B094JBXLWM:
    "A black pot and pan organizer shown in the fourteen-divider variant. Compare the space required for your bulkier cookware with the usable width of your cabinet.",
  B0CSPKSCP2:
    "A dark gray under-sink mat shown in the 22 × 34 inch variant for lining a cabinet floor. Measure around cabinet edges and plumbing before ordering and keep the floor accessible for leak checks.",
};
