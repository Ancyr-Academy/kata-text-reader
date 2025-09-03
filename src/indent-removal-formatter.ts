import { Formatter } from "./formatter.js";

export const indentRemovalFormatter: Formatter = (lines) =>
  lines.map((line) => line.trimStart());
