import path from "path";
import { Source } from "./source.js";
import { FilesystemSource } from "./filesystem-source.js";
import { GithubSource } from "./github-source.js";
import { OutputFormat } from "./output-format.js";
import { TextOutputFormat } from "./text-output-format.js";
import { JsonOutputFormat } from "./json-output-format.js";
import { Formatter } from "./formatter.js";
import { NoFormatting } from "./no-formatting.js";
import { IndentationFormatter } from "./indentation-formatter.js";
import { LineSelector } from "./line-selector.js";
import { AllLinesSelector } from "./all-lines-selector.js";
import { SpecificLinesSelector } from "./specific-lines-selector.js";

async function main(
  source: Source,
  lineSelector: LineSelector,
  formatter: Formatter,
  outputFormat: OutputFormat,
) {
  const sourceText = await source.readText();

  const lines = sourceText.split("\n");
  const selectedLines = lineSelector.selectLines(lines);
  const formattedLines = formatter.format(selectedLines);
  const finalText = formattedLines.join("\n");

  return outputFormat.toText(finalText);
}

const runText = () =>
  main(
    new FilesystemSource(path.resolve("samples", "mobydick.txt")),
    new AllLinesSelector(),
    new NoFormatting(),
    new TextOutputFormat(),
  );

const runGithub = () =>
  main(
    new GithubSource("facebook/react", "main", ".eslintrc.js"),
    new SpecificLinesSelector("10-12, 15, 17-20"),
    new IndentationFormatter(),
    new JsonOutputFormat(),
  );

const result = await runGithub();
console.log(result);
