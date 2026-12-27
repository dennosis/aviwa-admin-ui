import type {
  ArtVariation,
  ArtVariationInput,
} from "@/modules/art-variation/models/art-variation";
import type { AxiosInstance } from "axios";

/** A API responde em camelCase, mas recebe o corpo em snake_case. */
const toRequest = ({
  artId,
  artStorageId,
  artGenerationId,
  manufacturingTime,
  quantityStock,
  ...input
}: ArtVariationInput) => ({
  ...input,
  art_id: artId,
  art_storage_id: artStorageId,
  art_generation_id: artGenerationId,
  manufacturing_time: manufacturingTime,
  quantity_stock: quantityStock,
});

export class ArtVariationRepository {
  constructor(private readonly httpClient: AxiosInstance) {}

  async list(): Promise<ArtVariation[]> {
    const { data } =
      await this.httpClient.get<ArtVariation[]>("/art-variation");
    return data;
  }

  async get(id: number): Promise<ArtVariation> {
    const { data } = await this.httpClient.get<ArtVariation>(
      `/art-variation/${id}`,
    );
    return data;
  }

  async create(input: ArtVariationInput): Promise<ArtVariation> {
    const { data } = await this.httpClient.post<ArtVariation>(
      "/art-variation",
      toRequest(input),
    );
    return data;
  }

  async update(id: number, input: ArtVariationInput): Promise<ArtVariation> {
    const { data } = await this.httpClient.put<ArtVariation>(
      `/art-variation/${id}`,
      toRequest(input),
    );
    return data;
  }

  async delete(id: number): Promise<void> {
    await this.httpClient.delete(`/art-variation/${id}`);
  }
}
