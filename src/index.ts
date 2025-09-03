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
import { LineSelector } from "./line-selector.js";
import { allLinesSelector } from "./all-lines-selector.js";
import { specificLinesSelector } from "./specific-lines-selector.js";

async function main(
  reader: SourceReader,
  linesSelector: LineSelector,
  formatter: Formatter,
  outputFormatter: OutputFormatter,
) {
  let text = await reader();

  let textLines = linesSelector(text.split("\n"));

  textLines = formatter(textLines);

  return outputFormatter(textLines.join("\n"));
}

const runText = () =>
  main(
    createFsReader(path.resolve("samples", "mobydick.txt")),
    allLinesSelector,
    noopFormatter,
    textOutputFormatter,
  );

const runGithub = () =>
  main(
    createGithubReader("facebook/react", "main", ".eslintrc.js"),
    specificLinesSelector("10-12, 15, 17-20"),
    indentRemovalFormatter,
    jsonOutputFormatter,
  );

const result = await runGithub();
console.log(result);
