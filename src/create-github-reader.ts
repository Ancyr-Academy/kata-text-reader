import { SourceReader } from "./source-reader.js";

export const createGithubReader =
  (repository: string, branch: string, filePath: string): SourceReader =>
  async () => {
    const fullPath = `https://raw.githubusercontent.com/${repository}/${branch}/${filePath}`;
    const response = await fetch(fullPath);
    if (!response.ok) {
      throw new Error(
        `Failed to fetch file from GitHub: ${response.statusText}`,
      );
    }
    return response.text();
  };
