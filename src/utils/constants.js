export const STORAGE_TYPES = [
  { value: 'room-temp', short: 'Room temp', label: 'Room Temperature (Max 2 hours)' },
  { value: 'hot-held', short: 'Hot-held', label: 'Hot-Held 60°C or above (Max 4 hours)' },
  { value: 'refrigerated', short: 'Refrigerated', label: 'Refrigerated 5°C or below (Max 24 hours)' }
];

export const LISTING_STATUSES = {
  DRAFT: 'draft',
  LIVE: 'live',
  CLAIMED: 'claimed',
  COLLECTED: 'collected',
  EXPIRED: 'expired',
  CANCELLED: 'cancelled'
};

export const COMMON_TAGS = [
  'Veg',
  'Non-veg',
  'Dairy',
  'Egg',
  'Nuts',
  'Gluten',
  'Cooked rice'
];
