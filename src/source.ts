export interface Source {
  readText(): Promise<string>;
}
