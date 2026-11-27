import type { Article } from "@/types/catalog";
export interface GuidePlan {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  intent: "informational";
  introduction: string;
  content: Article["content"];
  outline: string[];
  recommendations: string[];
  relatedAsins: string[];
  internalLinks: NonNullable<Article["internalLinks"]>;
  disclosure: string;
  references: NonNullable<Article["references"]>;
  categoryId: string;
  status: "brief" | "draft" | "approved" | "published";
  createdAt: string;
  updatedAt: string;
  publishedAt: string | null;
}
export const guidePlans: GuidePlan[] = [
  {
    slug: "under-sink-organization",
    title: "Smart Under-Sink Organization Ideas for Small Kitchens",
    metaTitle: "Smart Under-Sink Organization Ideas for Small Kitchens",
    metaDescription:
      "Turn the space beneath a small kitchen sink into accessible storage without blocking shutoff valves or hiding leaks.",
    primaryKeyword: "under-sink organization ideas",
    secondaryKeywords: ["small kitchen storage", "under-sink cabinet"],
    intent: "informational",
    introduction:
      "Turn the space beneath a small kitchen sink into accessible storage without blocking shutoff valves or hiding leaks.",
    content: [
      {
        heading: "Start with a layout you can test today",
        body: "Take everything out and group it by job. Keep daily cleanup supplies together and refills in their own bin. Use an empty box the size of your intended organizer to rehearse taking it out with both doors open. If you have to tilt it, test again with the tallest bottle inside.",
      },
      {
        heading: "Choose between a bin, a shelf, and a drawer",
        body: "A shallow removable bin is a sensible first choice when you want fast access to the cabinet floor. A split shelf can make use of tall space on one side of a pipe, but the upper level still needs room for your hand. A pull-out drawer brings items forward; it needs a clear path past the hinges and can reduce space on the sides.",
      },
      {
        heading: "Measure before you buy",
        body: "Record the narrowest door opening, the usable width on each side of the pipe, interior depth, and clear height. Add room above bottles and in front of handles. Enter only the clear rectangular zone you intend to use in the Cabinet Organizer Fit Calculator. A positive result is a starting point for a physical fit check.",
      },
      {
        heading: "Keep maintenance easy",
        body: "Keep shutoff valves accessible and leave part of the cabinet floor visible. If you find moisture, identify the source before adding a mat or liner. Once the cabinet is loaded, confirm that you can still remove each bin and reach the valves without moving a shelf.",
      },
    ],
    outline: [
      "Start with a layout you can test today",
      "Choose between a bin, a shelf, and a drawer",
      "Measure before you buy",
      "Keep maintenance easy",
    ],
    recommendations: [
      "Measure and test a removable layout before selecting a product.",
    ],
    relatedAsins: ["B0CHNL1JYB", "B0CFQFMC4F", "B0BNQ56MH5", "B0CSPKSCP2"],
    internalLinks: [
      {
        label: "Cabinet Organizer Fit Calculator",
        path: "/tools/cabinet-organizer-fit-calculator/",
      },
      {
        label: "Home Organization",
        path: "/categories/home-organization/",
      },
    ],
    disclosure:
      "Findvora discloses any affiliate links near their placement. Product mentions require editorial and destination approval.",
    references: [],
    categoryId: "home-organization",
    status: "published",
    createdAt: "2026-11-27T00:00:00.000Z",
    updatedAt: "2026-11-27T00:00:00.000Z",
    publishedAt: "2026-11-27T00:00:00.000Z",
  },
  {
    slug: "organize-under-sink-around-pipes",
    title: "How to Organize Under Your Sink Around Pipes",
    metaTitle: "How to Organize Under Your Sink Around Pipes",
    metaDescription:
      "Plan storage around drain pipes and valves by measuring the separate clear zones they leave behind.",
    primaryKeyword: "under-sink storage around pipes",
    secondaryKeywords: ["sink plumbing clearance", "offset sink organizer"],
    intent: "informational",
    introduction:
      "Plan storage around drain pipes and valves by measuring the separate clear zones they leave behind.",
    content: [
      {
        heading: "Map the pipe from two directions",
        body: "Draw the cabinet from the front and side. Mark where the drain trap, supply lines, and valve handles protrude into the space. Measure the lowest point above each usable zone and the distance from the front opening to any pipe behind it. Include the space your hand needs to reach and turn each valve.",
      },
      {
        heading: "Match the organizer to the shape of the opening",
        body: "If the trap splits the cabinet into two narrow zones, compare two independent bins with a single offset shelf. Bins lift out separately and make inspections easier, but leave a gap between them. An offset shelf can use vertical space on the clear side, provided its frame and any sliding parts clear the pipe for their entire travel.",
      },
      {
        heading: "Test the insertion path with a template",
        body: "Cut cardboard to the organizer footprint and mark its height on a second piece. Move the template through the door opening at the angle you would use to install it. Repeat with doors fully open and a mock handle at the front. A shelf can fit inside and still fail this insertion test because of a face frame or hinge.",
      },
      {
        heading: "Check each clear zone separately",
        body: "Measure opening width, the shortest internal height, usable depth, and extra withdrawal clearance for each zone. Use the Cabinet Organizer Fit Calculator once per clear rectangular zone and select the obstruction warning if a pipe passes through it. Leave plumbing in place and keep room for inspection and maintenance.",
      },
    ],
    outline: [
      "Map the pipe from two directions",
      "Match the organizer to the shape of the opening",
      "Test the insertion path with a template",
      "Check each clear zone separately",
    ],
    recommendations: [
      "Measure and test a removable layout before selecting a product.",
    ],
    relatedAsins: ["B0CHNL1JYB", "B0CFQFMC4F", "B0BNQ56MH5"],
    internalLinks: [
      {
        label: "Cabinet Organizer Fit Calculator",
        path: "/tools/cabinet-organizer-fit-calculator/",
      },
      {
        label: "Home Organization",
        path: "/categories/home-organization/",
      },
    ],
    disclosure:
      "Findvora discloses any affiliate links near their placement. Product mentions require editorial and destination approval.",
    references: [],
    categoryId: "home-organization",
    status: "published",
    createdAt: "2026-11-27T00:00:00.000Z",
    updatedAt: "2026-11-27T00:00:00.000Z",
    publishedAt: "2026-11-27T00:00:00.000Z",
  },
  {
    slug: "metal-vs-plastic-under-sink-organizers",
    title: "Metal vs. Plastic Under-Sink Organizers",
    metaTitle: "Metal vs. Plastic Under-Sink Organizers",
    metaDescription:
      "Compare cleaning, stability, construction, and fit without assuming that material alone determines quality.",
    primaryKeyword: "metal vs plastic under-sink organizers",
    secondaryKeywords: ["coated steel storage", "plastic storage bins"],
    intent: "informational",
    introduction:
      "Compare cleaning, stability, construction, and fit without assuming that material alone determines quality.",
    content: [],
    outline: [
      "Define the storage problem",
      "Compare cleaning, stability, construction, and fit without assuming that material alone determines quality.",
      "Compare measurements and trade-offs",
      "Summarize what to check before buying",
    ],
    recommendations: [
      "Measure and test a removable layout before selecting a product.",
    ],
    relatedAsins: ["B0CHNL1JYB", "B0BZCTXKPZ"],
    internalLinks: [
      {
        label: "Cabinet Organizer Fit Calculator",
        path: "/tools/cabinet-organizer-fit-calculator/",
      },
      {
        label: "Home Organization",
        path: "/categories/home-organization/",
      },
    ],
    disclosure:
      "Findvora discloses any affiliate links near their placement. Product mentions require editorial and destination approval.",
    references: [],
    categoryId: "home-organization",
    status: "brief",
    createdAt: "2026-11-27T00:00:00.000Z",
    updatedAt: "2026-11-27T00:00:00.000Z",
    publishedAt: null,
  },
  {
    slug: "small-apartment-kitchen-organization",
    title: "Kitchen Organization for Small Apartments",
    metaTitle: "Kitchen Organization for Small Apartments",
    metaDescription:
      "Make a compact apartment kitchen easier to use by organizing around tasks, measuring cabinet openings, and prioritizing removable storage.",
    primaryKeyword: "small apartment kitchen organization",
    secondaryKeywords: ["compact kitchens", "small apartment storage"],
    intent: "informational",
    introduction:
      "Make a compact apartment kitchen easier to use by organizing around tasks, measuring cabinet openings, and prioritizing removable storage.",
    content: [
      {
        heading: "Give each task its own small zone",
        body: "Start with prep, cooking, and cleanup. Keep a cutting board and the tools you use together near the prep surface. Put lids where you can reach them while holding a pot, and move duplicates off the primary counter. Try the arrangement for several meals before buying a container.",
      },
      {
        heading: "Compare removable storage options",
        body: "A freestanding shelf can add a level to a tall cabinet without drilling, but it takes some of the opening height. A shallow removable bin is easier to lift out than a deep stack of containers. Upright lid storage can free a shelf for pans if the tallest lid clears the door frame and you can lift it out without disturbing the others.",
      },
      {
        heading: "Use a short measuring checklist",
        body: "Record the narrowest cabinet opening, inside width, usable depth, shelf clearance, and the space needed to remove items. Include hinges, handles, and appliances with doors or lids. Use the Cabinet Organizer Fit Calculator to check the smallest clear space before ordering.",
      },
      {
        heading: "Choose changes you can reverse",
        body: "A tray you already own can stand in for a pull-out bin while you try a layout. For racks that require anchoring, check the instructions and lease first. Put heavy items on stable lower shelves and follow the cabinet and organizer load limits.",
      },
    ],
    outline: [
      "Give each task its own small zone",
      "Compare removable storage options",
      "Use a short measuring checklist",
      "Choose changes you can reverse",
    ],
    recommendations: [
      "Measure and test a removable layout before selecting a product.",
    ],
    relatedAsins: ["B0BZCTXKPZ", "B09PFY63JQ", "B08BQBNXSQ"],
    internalLinks: [
      {
        label: "Cabinet Organizer Fit Calculator",
        path: "/tools/cabinet-organizer-fit-calculator/",
      },
      {
        label: "Kitchen Solutions",
        path: "/categories/kitchen-solutions/",
      },
    ],
    disclosure:
      "Findvora discloses any affiliate links near their placement. Product mentions require editorial and destination approval.",
    references: [],
    categoryId: "kitchen-solutions",
    status: "published",
    createdAt: "2026-11-27T00:00:00.000Z",
    updatedAt: "2026-11-27T00:00:00.000Z",
    publishedAt: "2026-11-27T00:00:00.000Z",
  },
  {
    slug: "pot-lid-storage-narrow-cabinets",
    title: "Pot Lid Storage Ideas for Narrow Cabinets",
    metaTitle: "Pot Lid Storage Ideas for Narrow Cabinets",
    metaDescription:
      "Evaluate upright, divided, and removable lid storage using lid diameter, knob height, and retrieval space.",
    primaryKeyword: "pot lid storage for narrow cabinets",
    secondaryKeywords: ["upright lid organizer", "narrow cabinet storage"],
    intent: "informational",
    introduction:
      "Evaluate upright, divided, and removable lid storage using lid diameter, knob height, and retrieval space.",
    content: [],
    outline: [
      "Define the storage problem",
      "Evaluate upright, divided, and removable lid storage using lid diameter, knob height, and retrieval space.",
      "Compare measurements and trade-offs",
      "Summarize what to check before buying",
    ],
    recommendations: [
      "Measure and test a removable layout before selecting a product.",
    ],
    relatedAsins: ["B0FJ2BRTT6", "B0C3D58X1B", "B094JBXLWM"],
    internalLinks: [
      {
        label: "Cabinet Organizer Fit Calculator",
        path: "/tools/cabinet-organizer-fit-calculator/",
      },
      {
        label: "Kitchen Solutions",
        path: "/categories/kitchen-solutions/",
      },
    ],
    disclosure:
      "Findvora discloses any affiliate links near their placement. Product mentions require editorial and destination approval.",
    references: [],
    categoryId: "kitchen-solutions",
    status: "brief",
    createdAt: "2026-11-27T00:00:00.000Z",
    updatedAt: "2026-11-27T00:00:00.000Z",
    publishedAt: null,
  },
  {
    slug: "small-kitchen-coffee-station",
    title: "How to Create a Small Kitchen Coffee Station",
    metaTitle: "How to Create a Small Kitchen Coffee Station",
    metaDescription:
      "Plan the footprint around appliance access, steam clearance, water filling, and washable trays.",
    primaryKeyword: "small kitchen coffee station",
    secondaryKeywords: ["small counter organization", "coffee station storage"],
    intent: "informational",
    introduction:
      "Plan the footprint around appliance access, steam clearance, water filling, and washable trays.",
    content: [],
    outline: [
      "Define the storage problem",
      "Plan the footprint around appliance access, steam clearance, water filling, and washable trays.",
      "Compare measurements and trade-offs",
      "Summarize what to check before buying",
    ],
    recommendations: [
      "Measure and test a removable layout before selecting a product.",
    ],
    relatedAsins: ["B0BZCTXKPZ", "B09PFY63JQ"],
    internalLinks: [
      {
        label: "Cabinet Organizer Fit Calculator",
        path: "/tools/cabinet-organizer-fit-calculator/",
      },
      {
        label: "Kitchen Solutions",
        path: "/categories/kitchen-solutions/",
      },
    ],
    disclosure:
      "Findvora discloses any affiliate links near their placement. Product mentions require editorial and destination approval.",
    references: [],
    categoryId: "kitchen-solutions",
    status: "brief",
    createdAt: "2026-11-27T00:00:00.000Z",
    updatedAt: "2026-11-27T00:00:00.000Z",
    publishedAt: null,
  },
  {
    slug: "pantry-organization-beginners",
    title: "Pantry Organization for Beginners",
    metaTitle: "Pantry Organization for Beginners",
    metaDescription:
      "Build pantry zones, rotate older items forward, and compare clear versus labeled bins before buying containers.",
    primaryKeyword: "pantry organization for beginners",
    secondaryKeywords: ["small pantry bins", "pantry zones"],
    intent: "informational",
    introduction:
      "Build pantry zones, rotate older items forward, and compare clear versus labeled bins before buying containers.",
    content: [],
    outline: [
      "Define the storage problem",
      "Build pantry zones, rotate older items forward, and compare clear versus labeled bins before buying containers.",
      "Compare measurements and trade-offs",
      "Summarize what to check before buying",
    ],
    recommendations: [
      "Measure and test a removable layout before selecting a product.",
    ],
    relatedAsins: ["B0BZCTXKPZ", "B08BQBNXSQ"],
    internalLinks: [
      {
        label: "Cabinet Organizer Fit Calculator",
        path: "/tools/cabinet-organizer-fit-calculator/",
      },
      {
        label: "Kitchen Solutions",
        path: "/categories/kitchen-solutions/",
      },
    ],
    disclosure:
      "Findvora discloses any affiliate links near their placement. Product mentions require editorial and destination approval.",
    references: [],
    categoryId: "kitchen-solutions",
    status: "brief",
    createdAt: "2026-11-27T00:00:00.000Z",
    updatedAt: "2026-11-27T00:00:00.000Z",
    publishedAt: null,
  },
  {
    slug: "protect-cabinets-water-leaks",
    title: "How to Protect Cabinets from Water Leaks",
    metaTitle: "How to Protect Cabinets from Water Leaks",
    metaDescription:
      "Distinguish splash protection from leak repair. Keep plumbing visible, make cleanup easy, and contact a qualified professional when appropriate.",
    primaryKeyword: "protect cabinets from water leaks",
    secondaryKeywords: ["under-sink cabinet protection", "leak inspection"],
    intent: "informational",
    introduction:
      "Distinguish splash protection from leak repair. Keep plumbing visible, make cleanup easy, and contact a qualified professional when appropriate.",
    content: [],
    outline: [
      "Define the storage problem",
      "Distinguish splash protection from leak repair. Keep plumbing visible, make cleanup easy, and contact a qualified professional when appropriate.",
      "Compare measurements and trade-offs",
      "Summarize what to check before buying",
    ],
    recommendations: [
      "Keep leak detection and repair separate from cabinet protection.",
    ],
    relatedAsins: ["B0CSPKSCP2"],
    internalLinks: [
      {
        label: "Cabinet Organizer Fit Calculator",
        path: "/tools/cabinet-organizer-fit-calculator/",
      },
      {
        label: "Home Organization",
        path: "/categories/home-organization/",
      },
    ],
    disclosure:
      "Findvora discloses any affiliate links near their placement. Product mentions require editorial and destination approval.",
    references: [],
    categoryId: "home-organization",
    status: "brief",
    createdAt: "2026-11-27T00:00:00.000Z",
    updatedAt: "2026-11-27T00:00:00.000Z",
    publishedAt: null,
  },
  {
    slug: "renter-friendly-kitchen-storage",
    title: "Renter-Friendly Kitchen Storage Solutions",
    metaTitle: "Renter-Friendly Kitchen Storage Solutions",
    metaDescription:
      "Compare freestanding and removable options, check lease requirements, and test where doors and drawers open.",
    primaryKeyword: "renter-friendly kitchen storage",
    secondaryKeywords: [
      "no-drill kitchen storage",
      "apartment cabinet organization",
    ],
    intent: "informational",
    introduction:
      "Compare freestanding and removable options, check lease requirements, and test where doors and drawers open.",
    content: [],
    outline: [
      "Define the storage problem",
      "Compare freestanding and removable options, check lease requirements, and test where doors and drawers open.",
      "Compare measurements and trade-offs",
      "Summarize what to check before buying",
    ],
    recommendations: [
      "Measure and test a removable layout before selecting a product.",
    ],
    relatedAsins: ["B0BZCTXKPZ", "B08BQBNXSQ", "B0C3D58X1B"],
    internalLinks: [
      {
        label: "Cabinet Organizer Fit Calculator",
        path: "/tools/cabinet-organizer-fit-calculator/",
      },
      {
        label: "Kitchen Solutions",
        path: "/categories/kitchen-solutions/",
      },
    ],
    disclosure:
      "Findvora discloses any affiliate links near their placement. Product mentions require editorial and destination approval.",
    references: [],
    categoryId: "kitchen-solutions",
    status: "brief",
    createdAt: "2026-11-27T00:00:00.000Z",
    updatedAt: "2026-11-27T00:00:00.000Z",
    publishedAt: null,
  },
  {
    slug: "measure-cabinets-for-organizers",
    title: "How to Measure Cabinets Before Buying Organizers",
    metaTitle: "How to Measure Cabinets Before Buying Organizers",
    metaDescription:
      "Show how to measure internal dimensions, insertion paths, door clearance, and obstacles before buying.",
    primaryKeyword: "how to measure cabinets for organizers",
    secondaryKeywords: ["cabinet opening width", "organizer clearance"],
    intent: "informational",
    introduction:
      "Show how to measure internal dimensions, insertion paths, door clearance, and obstacles before buying.",
    content: [],
    outline: [
      "Define the storage problem",
      "Show how to measure internal dimensions, insertion paths, door clearance, and obstacles before buying.",
      "Compare measurements and trade-offs",
      "Summarize what to check before buying",
    ],
    recommendations: [
      "Measure and test a removable layout before selecting a product.",
    ],
    relatedAsins: ["B0CHNL1JYB", "B0CFQFMC4F", "B0BNQ56MH5", "B094JBXLWM"],
    internalLinks: [
      {
        label: "Cabinet Organizer Fit Calculator",
        path: "/tools/cabinet-organizer-fit-calculator/",
      },
      {
        label: "Home Organization",
        path: "/categories/home-organization/",
      },
    ],
    disclosure:
      "Findvora discloses any affiliate links near their placement. Product mentions require editorial and destination approval.",
    references: [],
    categoryId: "home-organization",
    status: "brief",
    createdAt: "2026-11-27T00:00:00.000Z",
    updatedAt: "2026-11-27T00:00:00.000Z",
    publishedAt: null,
  },
];

export function projectGuide(guide: GuidePlan): Article | null {
  if (
    guide.status !== "published" ||
    !guide.publishedAt ||
    guide.content.length < 3
  )
    return null;
  return {
    id: guide.slug,
    slug: guide.slug,
    title: guide.title,
    excerpt: guide.introduction,
    categoryId: guide.categoryId,
    author: "Findvora Editorial",
    content: [
      ...guide.content,
      ...guide.recommendations.map((body, index) => ({
        heading:
          guide.recommendations.length === 1
            ? "Before you buy"
            : `Before you buy (${index + 1})`,
        body,
      })),
    ],
    publishedAt: guide.publishedAt,
    updatedAt: guide.updatedAt,
    seoMetadata: { title: guide.metaTitle, description: guide.metaDescription },
    relatedAsins: guide.relatedAsins,
    internalLinks: guide.internalLinks,
    references: guide.references,
  };
}
