import { Source } from "./source.js";
import fs from "fs";

export class FilesystemSource implements Source {
  constructor(private filePath: string) {}

  async readText(): Promise<string> {
    return fs.promises.readFile(this.filePath, "utf-8");
  }
}
