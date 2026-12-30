export const STORAGE_TYPES = [
  { value: "room_temperature", label: "Room Temperature (Max 2 hours)" },
  { value: "hot_held", label: "Hot-Held 60°C or above (Max 4 hours)" },
  { value: "refrigerated", label: "Refrigerated 5°C or below (Max 24 hours)" },
];

export const LISTING_STATUSES = {
  DRAFT: "draft",
  LIVE: "live",
  CLAIMED: "claimed",
  COLLECTED: "collected",
  EXPIRED: "expired",
  CANCELLED: "cancelled",
};

export const COMMON_TAGS = [
  "Veg",
  "Non-veg",
  "Dairy",
  "Egg",
  "Nuts",
  "Gluten",
  "Cooked rice",
];
