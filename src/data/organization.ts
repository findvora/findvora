export const fitCalculatorPath = "/tools/cabinet-organizer-fit-calculator/";
export const organizationLandings: Record<
  string,
  {
    title: string;
    paragraphs: string[];
    next: { label: string; path: string };
    subcategories: { id: string; name: string; description: string }[];
  }
> = {
  "home-organization": {
    title: "Storage that works around your space",
    paragraphs: [
      "Measure the narrowest door opening and the clear space inside. Sketch plumbing, shutoff valves, and hinge arms before choosing a layout.",
      "Try a cardboard template or a bin you already own. Keep valves and the cabinet floor visible, and test how you will lift out the organizer once it is loaded.",
    ],
    next: {
      label: "Explore Kitchen Solutions",
      path: "/categories/kitchen-solutions/",
    },
    subcategories: [
      {
        id: "under-sink-organization",
        name: "Under Sink Organization",
        description:
          "Divide the cabinet into clear zones around pipes and valves. Check each zone separately.",
      },
      {
        id: "small-space-living",
        name: "Small Space Living",
        description:
          "Start with the items you use daily. Try a removable layout before buying new storage.",
      },
      {
        id: "cabinet-protection",
        name: "Cabinet Protection",
        description:
          "Keep the floor visible for leak inspection and leave room to remove liners for cleaning.",
      },
    ],
  },
  "kitchen-solutions": {
    title: "Make room for everyday kitchen tasks",
    paragraphs: [
      "Group cookware by task and keep everyday items near where you use them.",
      "Measure the container footprint and the space you need to retrieve it. In narrow cabinets, test that a bin can pass the face frame with the door fully open.",
    ],
    next: {
      label: "Explore Home Organization",
      path: "/categories/home-organization/",
    },
    subcategories: [
      {
        id: "kitchen-storage",
        name: "Kitchen Storage",
        description:
          "Measure the smallest opening and allow room to pull drawers and baskets all the way out.",
      },
      {
        id: "pantry-organization",
        name: "Pantry Organization",
        description:
          "Group food by use and keep enough clearance to lift a full bin off the shelf.",
      },
      {
        id: "pot-lid-storage",
        name: "Pot & Lid Storage",
        description:
          "Measure lid diameter and knob height. Check that lids can be lifted out upright.",
      },
    ],
  },
};
