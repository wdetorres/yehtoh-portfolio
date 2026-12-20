import data from "../content/profile.json";

type Profile = {
  name: string;
  role: string;
  bio: string;
  email: string;
  phone?: string;
  instagram?: string;
  facebook?: string;
  avatar: string;
  portrait: string;
  portraitAlt: string;
  closing: string;
  closingAlt: string;
  shareImage: string;
  description: string;
};

export const profile: Profile = data;
