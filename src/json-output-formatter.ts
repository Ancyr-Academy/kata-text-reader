import { OutputFormatter } from "./output-formatter.js";

export const jsonOutputFormatter: OutputFormatter = (text) =>
  JSON.stringify({ text });
