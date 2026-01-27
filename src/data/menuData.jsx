export const STATIC_MENUS = {
  support: [
    { label: "Product Search", path: "/support/search" },
    { label: "Documentation", path: "/support/docs" },
    { label: "FAQs", path: "/support/faqs" },
    { label: "Contact Support", path: "/support/contact" },
  ],
  company: [
    { label: "About Us", path: "/company/about" },
    { label: "Our Team", path: "/company/team" },
    { label: "Careers", path: "/company/careers" },
  ],
  contacts: [
    { label: "Sales Team", path: "/contacts/sales" },
    { label: "Support", path: "/contacts/support" },
    { label: "Office Locations", path: "/contacts/locations" },
  ],
  trades: [
    { label: "Upcoming Events", path: "/trades/upcoming" },
    { label: "Past Events", path: "/trades/past" },
    { label: "Register", path: "/trades/register" },
  ],
};
import Gear_Icon from "../assets/sidebar/sidebar_gear_icon.svg";
export const SIDEBAR_MENU = [
  {
    id: "products",
    label: "Products",
    icon: Gear_Icon,
    isBold: true,
    subCategories: [],
  },
];

export const MENUS = {
  products: SIDEBAR_MENU,
  support: [
    { label: "Product Search", path: "/support/search" },
    { label: "Documentation", path: "/support/docs" },
    { label: "FAQs", path: "/support/faqs" },
    { label: "Contact Support", path: "/support/contact" },
  ],
  company: [
    { label: "About Us", path: "/company/about" },
    { label: "Our Team", path: "/company/team" },
    { label: "Careers", path: "/company/careers" },
  ],
  contacts: [
    { label: "Sales Team", path: "/contacts/sales" },
    { label: "Support", path: "/contacts/support" },
    { label: "Office Locations", path: "/contacts/locations" },
  ],
  trades: [
    { label: "Upcoming Events", path: "/trades/upcoming" },
    { label: "Past Events", path: "/trades/past" },
    { label: "Register", path: "/trades/register" },
  ],
};

export const PRODUCTS = [
  {
    id: 1,
    name: "Precision Optical Table 1HT",
    category: "Optical Tables",
    image:
      "https://images.unsplash.com/photo-1581092162562-40038f60fbf3?w=400&h=300&fit=crop",
    price: "$2,450",
    description:
      "Premium honeycomb optical table with non-magnetic top surface",
  },
  {
    id: 2,
    name: "IHB Honeycomb Breadboards",
    category: "Breadboards",
    image:
      "https://images.unsplash.com/photo-1581092160562-40038f60fbf2?w=400&h=300&fit=crop",
    price: "$1,280",
    description: "Aluminum honeycomb breadboards for optical precision work",
  },
  {
    id: 3,
    name: "Motorized Positioner Stage",
    category: "Positioners",
    image:
      "https://images.unsplash.com/photo-1581092160562-40038f60fbf1?w=400&h=300&fit=crop",
    price: "$3,890",
    description:
      "Multi-axis motorized positioning stage with precision control",
  },
  {
    id: 4,
    name: "Optical Mount System",
    category: "Mounts",
    image:
      "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=400&h=300&fit=crop",
    price: "$845",
    description: "Kinematic mirror mount with 3-point adjustable support",
  },
  {
    id: 5,
    name: "Vibration Isolation Platform",
    category: "Isolation",
    image:
      "https://images.unsplash.com/photo-1581092162562-40038f60fbf5?w=400&h=300&fit=crop",
    price: "$5,200",
    description: "Active vibration isolation for precision optical experiments",
  },
  {
    id: 6,
    name: "Laser Alignment Kit",
    category: "Accessories",
    image:
      "https://images.unsplash.com/photo-1581092162562-40038f60fbf6?w=400&h=300&fit=crop",
    price: "$420",
    description: "Complete laser alignment and mounting accessories set",
  },
];
// data/menuData.js

export const MAIN_MENU = [
  {
    id: "products",
    label: "Products",
    icon: "mdi:package-multiple",
  },
  {
    id: "support",
    label: "Support",
    icon: "mdi:help-circle-outline",
  },
  {
    id: "company",
    label: "Company",
    icon: "mdi:office-building",
  },
  {
    id: "contacts",
    label: "Contact Us",
    icon: "mdi:phone-outline",
  },
];

// Static sidebar data for each menu
export const SIDEBAR_MENUS = {
  // Products menu (dynamic from API)
  products: [
    {
      id: "dynamic-products",
      label: "Products",
      icon: "mdi:package-multiple",
      isBold: true,
      subCategories: [],
    },
  ],

  // Support menu (static)
  support: [
    {
      id: "support-menu",
      label: "Customer Support",
      icon: "mdi:help-circle-outline",
      isBold: true,
      subCategories: [
        { label: "Request Information", path: "/support/search" },
        { label: "Request Support", path: "/support/index" },
        { label: "Catalog In PDF", path: "/support/downloads" },
        { label: "Terms & Conditions", path: "/support/faqs" },
      ],
    },
  ],

  // Company menu (static)
  company: [
    {
      id: "company-menu",
      label: "Short Representation",
      icon: "mdi:office-building",
      isBold: true,
      subCategories: [
        { label: "Location On Map", path: "/company/about" },
        { label: "Partners", path: "/company/team" },
        { label: "Projects", path: "/company/projects" },
        { label: "Careers", path: "/company/careers" },
        { label: "Pulsed Video", path: "/company/pulsed-videos" },
      ],
    },
  ],

  // Contacts menu (static)
  contacts: [
    {
      id: "contacts-menu",
      label: "Main Office",
      icon: "mdi:phone-outline",
      isBold: true,
      subCategories: [
        { label: "Distribute Worldwide", path: "/contacts/sales" },
      ],
    },
  ],
};
