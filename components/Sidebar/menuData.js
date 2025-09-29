import { 
  FiHome, 
  FiFolder, 
  FiUsers, 
  FiShoppingBag, 
  FiTrendingUp,
  FiSettings,
  FiHelpCircle,
  FiPackage
} from "react-icons/fi";

export const menuData = [
  {
    name: "Dashboard",
    icon: FiHome,
    href: "/dashboard",
  },
  {
    name: "Products",
    icon: FiPackage,
    href: "/products",
  },
  {
    name: "Product",
    icon: FiFolder,
    children: [
      { name: "Overview", href: "/product/overview" },
      { name: "Drafts", href: "/product/drafts", badge: 3 },
      { name: "Released", href: "/product/released" },
      { name: "Comments", href: "/product/comments" },
      { name: "Scheduled", href: "/product/scheduled", badge: 8 },
    ],
  },
  {
    name: "Customers",
    icon: FiUsers,
    href: "/customers",
  },
  {
    name: "Shop",
    icon: FiShoppingBag,
    href: "/shop",
  },
  {
    name: "Income",
    icon: FiTrendingUp,
    href: "/income",
  },
  {
    name: "Settings",
    icon: FiSettings,
    href: "/settings",
  },
  {
    name: "Help",
    icon: FiHelpCircle,
    href: "/help",
  },
];
