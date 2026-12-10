export interface GuestData {
  slug: string;
  name: string;
  category?: string;
  quota?: number;
}

export interface RsvpItem {
  timestamp: string;
  slug: string;
  name: string;
  status: string;
  message: string;
}

export interface FamilyData {
  groomFamily: string[];
  brideFamily: string[];
}