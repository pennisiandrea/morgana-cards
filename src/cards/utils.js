const DEBUG = false;


export function devLog(source, ...args) {
  if (!DEBUG) {
    return;
  }

  console.info(
    `[Morgana Cards][${source}]`,
    ...args
  );
}