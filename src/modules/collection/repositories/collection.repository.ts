import type {
  Collection,
  CollectionInput,
} from "@/modules/collection/models/collection";
import type { AxiosInstance } from "axios";

export class CollectionRepository {
  constructor(private readonly httpClient: AxiosInstance) {}

  async list(): Promise<Collection[]> {
    const { data } =
      await this.httpClient.get<Collection[]>("/artist-collection");
    return data;
  }

  async get(id: number): Promise<Collection> {
    const { data } = await this.httpClient.get<Collection>(
      `/artist-collection/${id}`,
    );
    return data;
  }

  async create(input: CollectionInput): Promise<Collection> {
    const { data } = await this.httpClient.post<Collection>(
      "/artist-collection",
      input,
    );
    return data;
  }

  async update(id: number, input: CollectionInput): Promise<Collection> {
    const { data } = await this.httpClient.put<Collection>(
      `/artist-collection/${id}`,
      input,
    );
    return data;
  }

  async delete(id: number): Promise<void> {
    await this.httpClient.delete(`/artist-collection/${id}`);
  }
}
