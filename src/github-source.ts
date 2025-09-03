import { Source } from "./source.js";

export class GithubSource implements Source {
  constructor(
    private repository: string,
    private branch: string,
    private filePath: string,
  ) {}

  async readText(): Promise<string> {
    const url = `https://raw.githubusercontent.com/${this.repository}/${this.branch}/${this.filePath}`;
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(
        `Failed to fetch file from GitHub: ${response.statusText}`,
      );
    }
    return response.text();
  }
}
