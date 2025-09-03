import { Formatter } from "./formatter.js";
import { identity } from "./identity.js";

export const noopFormatter: Formatter = identity;
