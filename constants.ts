export const CONFIG = {
  APP_NAME: "MGH CREATOR STUDIO",
  UPI_ID: "8302651553-2@axl",
  FORMSPREE_URL: "https://formspree.io/f/mrblgbvj",
  PREMIUM_PACK_PRICE: 99,
  SUBSCRIPTION_PRICE_BASIC: 49,
  SUBSCRIPTION_PRICE_PRO: 99,
  FOLLOWERS_1K_PRICE: 169,
  SUBSCRIBERS_1K_PRICE: 1699,
  CELEBRATION_OFFER_PRICE: 65,
  COINS_PER_REFERRAL: 7,
  COINS_FOR_FREE_1K: 79,
  REFERRAL_CODES: [
    "MGHREF001","MGHREF002","MGHREF003","MGHREF004","MGHREF005",
    "MGHREF006","MGHREF007","MGHREF008","MGHREF009","MGHREF010",
    "MGHREF011","MGHREF012","MGHREF013","MGHREF014","MGHREF015"
  ]
};

export const SERVICES = {
    INSTAGRAM: 'Instagram Followers',
    YOUTUBE: 'YouTube Subscribers',
    OFFER: '3rd Year Celebration Offer',
    PREMIUM: 'Premium Editing Pack',
    SUBSCRIPTION: 'Pro Creator Subscription',
    REDEEM: 'Coin Redemption Reward'
};

// Exports required by other files
export const FORMSPREE_ENDPOINT = CONFIG.FORMSPREE_URL;
export const UPI_VPA = CONFIG.UPI_ID;

export const PRICES = {
    followers: CONFIG.FOLLOWERS_1K_PRICE,
    subscribers: CONFIG.SUBSCRIBERS_1K_PRICE,
    offer_followers: CONFIG.CELEBRATION_OFFER_PRICE
};

export const TEMPLATES_DATA = [
    { id: 1, title: 'Festival Post', img: 'https://via.placeholder.com/300x300?text=Festival+Post' },
    { id: 2, title: 'Business Card', img: 'https://via.placeholder.com/300x200?text=Business+Card' },
    { id: 3, title: 'YouTube Thumbnail', img: 'https://via.placeholder.com/320x180?text=Thumbnail' },
    { id: 4, title: 'Instagram Story', img: 'https://via.placeholder.com/180x320?text=Story' },
    { id: 5, title: 'Logo Design', img: 'https://via.placeholder.com/300x300?text=Logo' },
    { id: 6, title: 'Banner', img: 'https://via.placeholder.com/400x150?text=Banner' },
];

export const DRIVE_LINKS = [
    "https://drive.google.com/drive/folders/your-folder-id-1",
    "https://drive.google.com/drive/folders/your-folder-id-2"
];

export const OWNER_NAME = "Mamraj Ghugharwal";
export const OWNER_EMAIL = "mghedits@gmail.com";
export const SUPPORT_EMAIL = "support@mghedits.com";
export const WEBSITE_URL = "https://www.mghedits.com";
export const INSTAGRAM_URL = "https://instagram.com/mgh_edits";

export const ADMOB_BANNER_ID = "ca-app-pub-3940256099942544/6300978111"; // Test ID
export const ADMOB_REWARDED_ID = "ca-app-pub-3940256099942544/5224354917"; // Test ID

export const OFFER_EXPIRY_DATE = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(); // 7 days from now