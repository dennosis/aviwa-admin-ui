export interface Artist {
  id: number;
  name: string;
  description: string;
  creativeProcess: string | null;
  address: string | null;
  createdAt: string;
  updatedAt: string;
  createdBy: string;
  updatedBy: string;
}

export type ArtistInput = Pick<
  Artist,
  "name" | "description" | "creativeProcess" | "address"
>;
