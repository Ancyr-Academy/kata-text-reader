import { LineSelector } from "./line-selector.js";

export class SpecificLinesSelector implements LineSelector {
  constructor(private readonly lineSpec: string) {}

  selectLines(lines: string[]): string[] {
    const parts = this.lineSpec.split(",");
    const selectedLines: string[] = [];
    for (const part of parts) {
      if (part.includes("-")) {
        const [start, end] = part.split("-").map(Number);
        for (let i = start; i <= end; i++) {
          if (i - 1 < lines.length) {
            selectedLines.push(lines[i - 1]);
          }
        }
      } else {
        const lineNum = Number(part);
        if (lineNum - 1 < lines.length) {
          selectedLines.push(lines[lineNum - 1]);
        }
      }
    }
    return selectedLines;
  }
}
