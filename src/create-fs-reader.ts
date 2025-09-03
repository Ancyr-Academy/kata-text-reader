import { SourceReader } from "./source-reader.js";
import fs from "fs";

export const createFsReader =
  (filePath: string): SourceReader =>
  () =>
    fs.promises.readFile(filePath, "utf-8");
