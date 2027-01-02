import { copyFile, mkdir } from "node:fs/promises";

const appShell = "dist/index.html";

for (const route of ["designs", "book"]) {
  const directory = `dist/${route}`;
  await mkdir(directory, { recursive: true });
  await copyFile(appShell, `${directory}/index.html`);
}

await copyFile(appShell, "dist/404.html");
