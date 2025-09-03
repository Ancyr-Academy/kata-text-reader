import { OutputFormat } from "./output-format.js";

export class JsonOutputFormat implements OutputFormat {
  toText(text: string): string {
    return JSON.stringify({ text });
  }
}
