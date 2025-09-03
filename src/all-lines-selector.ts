import { LineSelector } from "./line-selector.js";

export class AllLinesSelector implements LineSelector {
  selectLines(lines: string[]): string[] {
    return lines;
  }
}
