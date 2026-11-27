import type { Article, Category, Merchant, Product } from "@/types/catalog";

export const categories: Category[] = [
  {
    id: "home-organization",
    slug: "home-organization",
    name: "Home Organization",
    icon: "house",
    description:
      "Measure cabinets, work around plumbing, and plan storage for compact spaces.",
  },
  {
    id: "kitchen-solutions",
    slug: "kitchen-solutions",
    name: "Kitchen Solutions",
    icon: "house",
    description:
      "Organize cookware, pantry staples, and work surfaces in small kitchens.",
  },
  {
    id: "technology",
    slug: "technology",
    name: "Technology",
    icon: "cpu",
    description: "Computing gear and everyday accessories.",
  },
  {
    id: "electronics",
    slug: "electronics",
    name: "Electronics",
    icon: "headphones",
    description: "Audio, displays, and personal electronics.",
  },
  {
    id: "home-office",
    slug: "home-office",
    name: "Home Office",
    icon: "monitor",
    description: "Tools for a more comfortable workspace.",
  },
  {
    id: "smart-home",
    slug: "smart-home",
    name: "Smart Home",
    icon: "wifi",
    description: "Connected devices for everyday routines.",
  },
  {
    id: "home-living",
    slug: "home-living",
    name: "Home & Living",
    icon: "house",
    description: "Practical upgrades for your living space.",
  },
  {
    id: "fitness",
    slug: "fitness",
    name: "Fitness",
    icon: "dumbbell",
    description: "Equipment for movement and recovery.",
  },
  {
    id: "automotive",
    slug: "automotive",
    name: "Automotive",
    icon: "car",
    description: "Accessories and tools for the road.",
  },
  {
    id: "software-ai",
    slug: "software-ai-tools",
    name: "Software & AI Tools",
    icon: "sparkles",
    description: "Software for work and creative projects.",
  },
];
export const merchants: Merchant[] = [
  {
    id: "amazon-us",
    name: "Amazon US",
    website: "https://www.amazon.com",
    affiliateNetwork: "Amazon Associates",
    country: "US",
    status: "active",
    commission: null,
  },
];
const date = "2026-11-26T00:00:00.000Z";
function example(
  id: string,
  name: string,
  categoryId: string,
  description: string,
  specifications: Product["specifications"],
  pros: string[],
  cons: string[],
): Product {
  return {
    id,
    slug: id,
    name,
    categoryId,
    description,
    specifications,
    pros,
    cons,
    brand: "Demo product",
    images: [],
    merchantOffers: [],
    editorialStatus: "demo",
    rating: null,
    createdAt: date,
    updatedAt: date,
  };
}
export const demoProducts = [
  example(
    "compact-keyboard",
    "Compact Wireless Keyboard",
    "home-office",
    "An illustrative keyboard for small desks and shared workspaces.",
    { Layout: "Compact", Connectivity: "Bluetooth" },
    ["Leaves more room for mouse movement"],
    ["No dedicated number pad"],
  ),
  example(
    "full-size-keyboard",
    "Full-Size Wired Keyboard",
    "home-office",
    "An illustrative keyboard for spreadsheet-heavy work and fixed desks.",
    { Layout: "Full size", Connectivity: "USB" },
    ["Dedicated number pad"],
    ["Takes up more desk space"],
  ),
  example(
    "travel-hub",
    "Travel USB-C Hub",
    "technology",
    "An illustrative hub for adding connections to a portable workstation.",
    { Connector: "USB-C", Format: "Travel" },
    ["Easy to pack"],
    ["Host capabilities determine video support"],
  ),
  example(
    "over-ear-headphones",
    "Over-Ear Headphones",
    "electronics",
    "An illustrative pair of headphones for focused listening at a desk.",
    { Fit: "Over-ear", Format: "Closed-back" },
    ["Cups cover the ears"],
    ["Bulkier to carry"],
  ),
];
function guide(
  id: string,
  title: string,
  categoryId: string,
  excerpt: string,
  content: Article["content"],
): Article {
  return {
    id,
    slug: id,
    title,
    categoryId,
    excerpt,
    content,
    author: "Findvora Editorial",
    publishedAt: date,
    updatedAt: date,
    seoMetadata: { title, description: excerpt },
  };
}
export const articles = [
  guide(
    "choose-a-keyboard",
    "How to choose a keyboard for your desk",
    "home-office",
    "Weigh desk space, layout, and connectivity before committing to a keyboard.",
    [
      {
        heading: "Start with your work",
        body: "If you enter numbers throughout the day, reserve space for a number pad. If you rarely use one, a compact keyboard can free up room for your mouse.",
      },
      {
        heading: "Check your devices",
        body: "Look up operating system support and the connector on each device you use. For wireless models, check how pairing and switching between devices works.",
      },
      {
        heading: "Measure your setup",
        body: "Measure the usable width of your desk, including space for the mouse. Look at the keyboard’s height and tilt alongside your regular typing position.",
      },
    ],
  ),
  guide(
    "choose-a-usb-c-hub",
    "What to check before buying a USB-C hub",
    "technology",
    "Match the hub to the ports, displays, and power your setup requires.",
    [
      {
        heading: "Check the host port",
        body: "USB-C describes a connector shape. Read your computer’s port specifications to confirm video output, charging, and data rates for that port.",
      },
      {
        heading: "Check the display configuration",
        body: "Verify the supported resolution and refresh rate with your intended combination of displays. The computer, hub, and cables all affect the result.",
      },
      {
        heading: "Budget for charging",
        body: "Confirm how much power reaches the computer after the hub reserves power for its own operation. Compare that figure with your computer’s charging requirements.",
      },
    ],
  ),
];
