import {
  BookOpen,
  Clapperboard,
  Clock,
  Compass,
  Film,
  Flame,
  Music,
  Newspaper,
  PlayCircle,
  Sparkles,
  Star,
  Trophy,
  Tv,
} from "lucide-react";

/** Distinct movie posters from the iTunes movie chart catalog (one per category). */
const categoryImages = {
  channelsSports: "/imgs/posters/531582717.webp",
  channelsFootball: "/imgs/posters/1895899231.webp",
  channelsMovies: "/imgs/posters/1817250319.webp",
  channelsSeries: "/imgs/posters/6822809776.webp",
  channelsNews: "/imgs/posters/6792001121.webp",
  channelsKids: "/imgs/posters/6781878568.webp",
  channelsEntertainment: "/imgs/posters/1219320615.webp",
  channelsInternational: "/imgs/posters/314918278.webp",
  channels24x7: "/imgs/posters/1891848932.webp",
  channelsCinema: "/imgs/posters/6829083192.webp",
  channelsDocumentaries: "/imgs/posters/6810276404.webp",
  channelsMusic: "/imgs/posters/460368162.webp",
  channelsLifestyle: "/imgs/posters/1488964698.webp",
};

export const brand = {
  name: "Flash 4K IPTV",
  shortName: "Flash 4K",
  tagline: "Premium IP Television. Elevated.",
  description:
    "Premium IPTV delivering 26,000+ live channels, 100,000+ movies & series in crystal-clear 4K. Trusted by thousands for reliable sports, entertainment, and 24/7 support across every device.",
  primaryCta: "Get Started",
  secondaryCta: "View Plans",
  disclaimer:
    "Flash 4K IPTV is an independent streaming service platform. Channel availability and events may vary by region and package. We are not affiliated with FIFA, sports leagues, broadcasters, or third-party channel owners.",
};

export const contact = {
  email: "support@flash4kiptv.com",
  whatsappNumber: "212624637669",
  whatsappBaseUrl: "https://wa.me",
  defaultWhatsAppMessage:
    "Hello Flash 4K IPTV, I want help choosing an IPTV package. Please send me the available plans.",
  trialWhatsAppMessage:
    "Hello Flash 4K IPTV, I want to ask about the free trial.\n\nPlease help me test the service.",
};

export const channelCategories = [
  {
    title: "Live Sports",
    type: "Sports",
    count: "1,500+",
    icon: Trophy,
    gradient: "from-field/45 via-electric/20 to-champagne/25",
    image: [categoryImages.channelsSports],
    description:
      "Match-day categories for live football, international sports, and major events.",
  },
  {
    title: "Football",
    type: "Sports",
    count: "650+",
    icon: Flame,
    gradient: "from-field/55 via-champagne/25 to-electric/20",
    image: [categoryImages.channelsFootball],
    description:
      "Football-focused viewing for big fixtures, previews, and sports nights.",
  },
  {
    title: "Movies",
    type: "Movies",
    count: "18,000+",
    icon: Clapperboard,
    gradient: "from-aura/35 via-electric/20 to-champagne/25",
    image: [categoryImages.channelsMovies],
    description: "Premium cinema-style categories with safe VOD organization.",
  },
  {
    title: "Series",
    type: "Series",
    count: "42,000+",
    icon: PlayCircle,
    gradient: "from-electric/35 via-aura/20 to-platinum/20",
    image: [categoryImages.channelsSeries],
    description:
      "Series and box-set style categories for everyday entertainment.",
  },
  {
    title: "News",
    type: "News",
    count: "400+",
    icon: Newspaper,
    gradient: "from-platinum/25 via-electric/20 to-field/25",
    image: [categoryImages.channelsNews],
    description:
      "Regional and international news categories with guide support.",
  },
  {
    title: "Kids",
    type: "Kids",
    count: "350+",
    icon: Star,
    gradient: "from-electric/25 via-champagne/20 to-field/20",
    image: [categoryImages.channelsKids],
    description:
      "Family-friendly categories for cartoons, learning, and kids entertainment.",
  },
  {
    title: "Entertainment",
    type: "Entertainment",
    count: "3,800+",
    icon: Tv,
    gradient: "from-champagne/35 via-electric/20 to-aura/25",
    image: [categoryImages.channelsEntertainment],
    description:
      "Live entertainment, lifestyle, variety, and general TV categories.",
  },
  {
    title: "International",
    type: "International",
    count: "4,000+",
    icon: Compass,
    gradient: "from-field/35 via-aura/20 to-champagne/25",
    image: [categoryImages.channelsInternational],
    description: "International TV categories for global homes and travelers.",
  },
  {
    title: "24/7 Channels",
    type: "Entertainment",
    count: "900+",
    icon: Clock,
    gradient: "from-electric/30 via-field/20 to-champagne/20",
    image: [categoryImages.channels24x7],
    description:
      "Always-on entertainment categories organized for easy browsing.",
  },
  {
    title: "Premium Cinema",
    type: "Movies",
    count: "12,000+",
    icon: Film,
    gradient: "from-aura/40 via-champagne/20 to-electric/20",
    image: [categoryImages.channelsCinema],
    description:
      "Movie-night categories with abstract premium cinema presentation.",
  },
  {
    title: "Documentaries",
    type: "Entertainment",
    count: "700+",
    icon: BookOpen,
    gradient: "from-platinum/25 via-field/20 to-aura/20",
    image: [categoryImages.channelsDocumentaries],
    description: "Documentary and factual entertainment categories.",
  },
  {
    title: "Music",
    type: "Entertainment",
    count: "300+",
    icon: Music,
    gradient: "from-champagne/30 via-aura/25 to-electric/20",
    image: [categoryImages.channelsMusic],
    description: "Music, radio-style, and performance categories.",
  },
  {
    title: "Lifestyle",
    type: "Entertainment",
    count: "500+",
    icon: Sparkles,
    gradient: "from-field/30 via-electric/20 to-platinum/20",
    image: [categoryImages.channelsLifestyle],
    description: "Lifestyle, travel, food, and home entertainment categories.",
  },
];

export const pricingConfig = {
  currency: "USD",
  deviceOptions: [1, 2, 3],
  promoLabel: "Find your fit",
  checkoutLabel: "Activate via WhatsApp",
  plansByDevices: {
    1: [
      {
        months: 3,
        label: "3 Months",
        price: 35,
        savingsLabel: "Save 14%",
        cta: "Get Started - 3 Months",
      },
      {
        months: 6,
        label: "6 Months",
        price: 49,
        savingsLabel: "Save 33%",
        cta: "Get Started - 6 Months",
      },
      {
        months: 12,
        label: "12 Months",
        planLabel: "Subscription",
        price: 69,
        regularPrice: 82.8,
        savingsLabel: "BEST VALUE",
        badge: "BEST VALUE",
        bonus: "2 Months Free",
        description: "Pay for 10 months, get 12",
        monthlyEquivalent: "Just $5.75/mo",
        cta: "Get Started - 12 Months",
      },
    ],
    2: [
      {
        months: 3,
        label: "3 Months",
        price: 55,
        savingsLabel: "Save 20%",
        cta: "Get Started - 3 Months",
      },
      {
        months: 6,
        label: "6 Months",
        price: 75,
        savingsLabel: "Save 46%",
        cta: "Get Started - 6 Months",
      },
      {
        months: 12,
        label: "12 Months",
        planLabel: "Subscription",
        price: 115,
        regularPrice: 138,
        savingsLabel: "BEST VALUE",
        badge: "BEST VALUE",
        bonus: "2 Months Free",
        description: "Pay for 10 months, get 12",
        monthlyEquivalent: "Just $9.58/mo",
        cta: "Get Started - 12 Months",
      },
    ],
    3: [
      {
        months: 3,
        label: "3 Months",
        price: 75,
        savingsLabel: "Save 17%",
        cta: "Get Started - 3 Months",
      },
      {
        months: 6,
        label: "6 Months",
        price: 99,
        savingsLabel: "Save 45%",
        cta: "Get Started - 6 Months",
      },
      {
        months: 12,
        label: "12 Months",
        planLabel: "Subscription",
        price: 149,
        regularPrice: 178.8,
        savingsLabel: "BEST VALUE",
        badge: "BEST VALUE",
        bonus: "2 Months Free",
        description: "Pay for 10 months, get 12",
        monthlyEquivalent: "Just $12.42/mo",
        cta: "Get Started - 12 Months",
      },
    ],
  },
} as const;

export const faqs = [
  {
    question: "How do I activate Flash 4K IPTV?",
    answer:
      "Choose a package, message us on WhatsApp, receive payment instructions, and support will send your activation details with setup guidance.",
  },
  {
    question: "Can I watch live sports?",
    answer:
      "Explore our live sports categories and ask support about the events you want to watch. Availability varies by region and package, so test your setup before match day.",
  },
  {
    question: "Which devices are supported?",
    answer:
      "Smart TV (Samsung, LG, Sony), Fire TV Stick, Android TV, Google TV, Apple TV, Nvidia Shield, Chromecast, Roku, MAG Box, iPhone, iPad, Android phones, tablets, Windows PC, and Mac are all supported.",
  },
  {
    question: "Does every plan include VOD and EPG?",
    answer:
      "Yes. Every plan includes 26,000+ live channels, 100,000+ VOD titles, EPG guide support on compatible apps, and setup guidance.",
  },
  {
    question: "Can I use multiple devices?",
    answer:
      "Yes. Pricing supports 1, 2, or 3 device connections. Select the correct device count before messaging support on WhatsApp.",
  },
  {
    question: "Is there a guarantee?",
    answer:
      "Plans include a 7-day money-back guarantee policy. Support will help resolve setup, access, and playback issues quickly during that period.",
  },
  {
    question: "What internet speed do I need for 4K streaming?",
    answer:
      "For 4K streaming, we recommend a stable 25 Mbps or higher connection. HD and FHD streams perform well on 10-15 Mbps stable connections.",
  },
  {
    question: "Do you offer a free trial?",
    answer:
      "Yes. Message us on WhatsApp to inquire about our free trial options and test the service on your device before committing.",
  },
];

export const supportFaqs = [
  ...faqs.slice(0, 5),
  {
    question: "What should I do before a big match?",
    answer:
      "Activate early, test your player app, refresh EPG data, use a stable connection, and contact WhatsApp support before match time if you need help.",
  },
  {
    question: "How can I reduce buffering?",
    answer:
      "Use Ethernet when possible, restart your player app, close background apps, refresh the playlist, and test another compatible player if your device is old.",
  },
];
