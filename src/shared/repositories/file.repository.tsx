import type { AxiosInstance } from "axios";

export class FileRepository {
  constructor(private readonly httpClient: AxiosInstance) {}
  async getFileBlob(url: string): Promise<Blob> {
    const { data } = await this.httpClient.get<Blob>(url, {
      responseType: "blob",
    });
    return data;
  }
}
