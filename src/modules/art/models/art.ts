export interface Art {
  id: number;
  name: string;
  description: string;
  code: string;
  year: number;
  artistId: number;
  artistCollectionId: number | null;
  createdAt: string;
  updatedAt: string;
  createdBy: string;
  updatedBy: string;
}

export type ArtInput = Pick<
  Art,
  "name" | "description" | "code" | "year" | "artistId" | "artistCollectionId"
>;
