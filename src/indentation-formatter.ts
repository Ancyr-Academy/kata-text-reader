import { Formatter } from "./formatter.js";

export class IndentationFormatter implements Formatter {
  format(lines: string[]): string[] {
    return lines.map((line) => line.trimStart());
  }
}
