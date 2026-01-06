export type User = {
  id: string;
  name: string;
  avatarUrl: string;
  rating: number;
  reviews: number;
  memberSince: string;
};

export type Listing = {
  id: string;
  sneakerName: string;
  brand: string;
  size: number | string;
  condition: "New" | "Like New" | "Used";
  intent: "Sell" | "Trade" | "Swap";
  price?: number;
  description: string;
  photos: string[];
  seller: User;
  postedAt: string;
};
