export interface ArtVariation {
  id: number;
  name: string;
  width: number;
  height: number;
  depth: number;
  weight: number;
  price: number;
  artId: number;
  artStorageId: number;
  artGenerationId: number | null;
  manufacturingTime: number;
  quantityStock: number;
  createdAt: string;
  updatedAt: string;
  createdBy: string;
  updatedBy: string;
}

export type ArtVariationInput = Pick<
  ArtVariation,
  | "name"
  | "width"
  | "height"
  | "depth"
  | "weight"
  | "price"
  | "artId"
  | "artStorageId"
  | "artGenerationId"
  | "manufacturingTime"
  | "quantityStock"
>;
