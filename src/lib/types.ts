export type ProjectCategory = "Residencial" | "Comercial" | "Cultural" | "Interiores";

export type Orientation = "portrait" | "landscape" | "square";

export interface ImageAsset {
  src: string;
  alt: string;
  orientation: Orientation;
}

export interface Project {
  slug: string;
  name: string;
  category: ProjectCategory;
  year: number;
  location: string;
  area: string;
  client: string;
  summary: string;
  description: string[];
  cover: ImageAsset;
  gallery: ImageAsset[];
  featured?: boolean;
}

export interface Post {
  slug: string;
  title: string;
  date: string; // ISO AAAA-MM-DD
  category: string;
  readingTime: string;
  excerpt: string;
  cover: ImageAsset;
  author: string;
  body: PostBlock[];
}

export type PostBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "quote"; text: string }
  | { type: "image"; image: ImageAsset; caption?: string };

export interface Service {
  number: string;
  title: string;
  description: string;
  deliverables: string[];
}

export interface TeamMember {
  name: string;
  role: string;
  photo: ImageAsset;
}

export interface Award {
  year: number;
  title: string;
  project: string;
}
