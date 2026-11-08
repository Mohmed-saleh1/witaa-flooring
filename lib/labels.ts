import { features } from "@/content/site";
import type { Availability, InquiryIntent, InquiryStatus } from "@/lib/types";

export const intentLabels: Record<InquiryIntent, string> = {
  buy: "شراء",
  quote: "عرض سعر",
  sample: "عينة",
  consult: "استشارة",
};

export const statusLabels: Record<InquiryStatus, string> = {
  new: "جديد",
  contacted: "تم التواصل",
  closed: "مغلق",
};

export const availabilityLabels: Record<Availability, string> = {
  available: "متوفر",
  on_request: "حسب الطلب",
  unavailable: "غير متوفر حاليًا",
};

const allNavItems = [
  { href: "/", label: "الرئيسية" },
  { href: "/products", label: "المنتجات" },
  { href: "/solutions", label: "الحلول" },
  { href: "/projects", label: "المشاريع" },
  { href: "/about", label: "عن وِطاء" },
  { href: "/contact", label: "تواصل معنا" },
] as const;

export const navItems = allNavItems.filter((item) => features.solutions || item.href !== "/solutions");
