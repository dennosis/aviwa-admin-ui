export class ImageFile {
  public url: string;
  public name?: string;
  public file?: File;
  constructor({
    url,
    name,
    file,
  }: {
    url: string;
    name?: string;
    file?: File;
  }) {
    this.url = url;
    this.name = name;
    this.file = file;
  }
}
