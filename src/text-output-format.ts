import { OutputFormat } from "./output-format.js";

export class TextOutputFormat implements OutputFormat {
  toText(text: string): string {
    return text;
  }
}
