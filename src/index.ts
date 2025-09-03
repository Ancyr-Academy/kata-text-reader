import path from "path";
import { SourceReader } from "./source-reader.js";
import { createFsReader } from "./create-fs-reader.js";
import { createGithubReader } from "./create-github-reader.js";
import { OutputFormatter } from "./output-formatter.js";
import { textOutputFormatter } from "./text-output-formatter.js";
import { jsonOutputFormatter } from "./json-output-formatter.js";
import { Formatter } from "./formatter.js";
import { noopFormatter } from "./noop-formatter.js";
import { indentRemovalFormatter } from "./indent-removal-formatter.js";

async function main(
  reader: SourceReader,
  lines: string | null,
  formatter: Formatter,
  outputFormatter: OutputFormatter,
) {
  let text = await reader();

  let textLines = text.split("\n");

  if (lines) {
    const parts = lines.split(",");
    const selectedLines: string[] = [];
    for (const part of parts) {
      if (part.includes("-")) {
        const [start, end] = part.split("-").map(Number);
        for (let i = start; i <= end; i++) {
          if (i - 1 < textLines.length) {
            selectedLines.push(textLines[i - 1]);
          }
        }
      } else {
        const lineNum = Number(part);
        if (lineNum - 1 < textLines.length) {
          selectedLines.push(textLines[lineNum - 1]);
        }
      }
    }

    textLines = selectedLines;
  }

  textLines = formatter(textLines);

  return outputFormatter(textLines.join("\n"));
}

const runText = () =>
  main(
    createFsReader(path.resolve("samples", "mobydick.txt")),
    null,
    noopFormatter,
    textOutputFormatter,
  );

const runGithub = () =>
  main(
    createGithubReader("facebook/react", "main", ".eslintrc.js"),
    "10-12, 15, 17-20",
    indentRemovalFormatter,
    jsonOutputFormatter,
  );

const result = await runGithub();
console.log(result);
