import type { Artist, ArtistInput } from "@/modules/artist/models/artist";
import type { AxiosInstance } from "axios";

/** A API responde em camelCase, mas recebe o corpo em snake_case. */
const toRequest = ({ creativeProcess, ...input }: ArtistInput) => ({
  ...input,
  creative_process: creativeProcess,
});

export class ArtistRepository {
  constructor(private readonly httpClient: AxiosInstance) {}

  async listArtists(): Promise<Artist[]> {
    const { data } = await this.httpClient.get<Artist[]>("/artist");
    return data;
  }

  async get(id: number): Promise<Artist> {
    const { data } = await this.httpClient.get<Artist>(`/artist/${id}`);
    return data;
  }

  async create(input: ArtistInput): Promise<Artist> {
    const { data } = await this.httpClient.post<Artist>(
      "/artist",
      toRequest(input),
    );
    return data;
  }

  async update(id: number, input: ArtistInput): Promise<Artist> {
    const { data } = await this.httpClient.put<Artist>(
      `/artist/${id}`,
      toRequest(input),
    );
    return data;
  }

  async delete(id: number): Promise<void> {
    await this.httpClient.delete(`/artist/${id}`);
  }
}
