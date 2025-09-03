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
import { joinLines, pipe, splitLines } from "./utils.js";

const main = (
  readLines: SourceReader,
  selectLines: LineSelector,
  format: Formatter,
  output: OutputFormatter,
) =>
  readLines().then((text) =>
    pipe(splitLines, selectLines, format, joinLines, output)(text),
  );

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
