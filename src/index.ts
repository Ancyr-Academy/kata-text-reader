import path from "path";
import { Source } from "./source.js";
import { FilesystemSource } from "./filesystem-source.js";
import { GithubSource } from "./github-source.js";
import { OutputFormat } from "./output-format.js";
import { TextOutputFormat } from "./text-output-format.js";
import { JsonOutputFormat } from "./json-output-format.js";

interface Formatter {
  format(lines: string[]): string[];
}

class NoFormatting implements Formatter {
  format(lines: string[]): string[] {
    return lines;
  }
}

class IndentationFormatter implements Formatter {
  format(lines: string[]): string[] {
    return lines.map((line) => line.trimStart());
  }
}

async function main(
  source: Source,
  lines: string | null,
  formatter: Formatter,
  outputFormat: OutputFormat,
) {
  let text = await source.readText();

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

  textLines = formatter.format(textLines);

  return outputFormat.toText(textLines.join("\n"));
}

const runText = () =>
  main(
    new FilesystemSource(path.resolve("samples", "mobydick.txt")),
    null,
    new NoFormatting(),
    new TextOutputFormat(),
  );

const runGithub = () =>
  main(
    new GithubSource("facebook/react", "main", ".eslintrc.js"),
    "10-12, 15, 17-20",
    new IndentationFormatter(),
    new JsonOutputFormat(),
  );

const result = await runGithub();
console.log(result);
