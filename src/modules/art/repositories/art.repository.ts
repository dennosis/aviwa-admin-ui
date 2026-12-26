import type { Art, ArtInput } from "@/modules/art/models/art";
import type { AxiosInstance } from "axios";

/** A API responde em camelCase, mas recebe o corpo em snake_case. */
const toRequest = ({ artistId, artistCollectionId, ...input }: ArtInput) => ({
  ...input,
  artist_id: artistId,
  artist_collection_id: artistCollectionId,
});

export class ArtRepository {
  constructor(private readonly httpClient: AxiosInstance) {}

  async list(): Promise<Art[]> {
    const { data } = await this.httpClient.get<Art[]>("/art");
    return data;
  }

  async get(id: number): Promise<Art> {
    const { data } = await this.httpClient.get<Art>(`/art/${id}`);
    return data;
  }

  async create(input: ArtInput): Promise<Art> {
    const { data } = await this.httpClient.post<Art>("/art", toRequest(input));
    return data;
  }

  async update(id: number, input: ArtInput): Promise<Art> {
    const { data } = await this.httpClient.put<Art>(
      `/art/${id}`,
      toRequest(input),
    );
    return data;
  }

  async delete(id: number): Promise<void> {
    await this.httpClient.delete(`/art/${id}`);
  }
}
