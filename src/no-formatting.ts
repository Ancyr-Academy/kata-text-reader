import { Formatter } from "./formatter.js";

export class NoFormatting implements Formatter {
  format(lines: string[]): string[] {
    return lines;
  }
}
