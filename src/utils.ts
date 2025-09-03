export const identity = <T extends any>(input: T): T => input;
export const noop = (): void => {};
export const splitLines = (text: string) => text.split("\n");
export const joinLines = (lines: string[]) => lines.join("\n");
export const pipe =
  (...fns: Array<(arg: any) => any>) =>
  (x: any) =>
    fns.reduce((v, f) => f(v), x);