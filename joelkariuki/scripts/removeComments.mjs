import { promises as fs } from "fs";
import path from "path";
import { fileURLToPath } from "url";
import stripComments from "strip-comments";

const __filename = fileURLToPath(import.meta.url);
const projectRoot = path.resolve(path.dirname(__filename), "..");

const languageByExtension = new Map([
  [".js", "javascript"],
  [".jsx", "javascript"],
  [".cjs", "javascript"],
  [".mjs", "javascript"],
  [".ts", "typescript"],
  [".tsx", "typescript"],
  [".html", "html"],
  [".htm", "html"],
]);

const cssExtensions = new Set([".css", ".scss", ".sass", ".less"]);
const cssBlockComments = /\/\*[\s\S]*?\*\//g;

const ignoredDirs = new Set([
  "node_modules",
  "dist",
  ".git",
  ".vscode",
  ".idea",
]);

async function collectFiles(dir) {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  const files = [];

  for (const entry of entries) {
    const entryPath = path.join(dir, entry.name);

    if (entry.isDirectory()) {
      if (ignoredDirs.has(entry.name)) continue;
      files.push(...(await collectFiles(entryPath)));
      continue;
    }

    files.push(entryPath);
  }

  return files;
}

function stripHtmlComments(contents) {
  return contents.replace(/<!--[\s\S]*?-->/g, "");
}

function stripCssComments(contents) {
  return contents.replace(cssBlockComments, "");
}

async function processFile(filePath) {
  const ext = path.extname(filePath).toLowerCase();
  const isCss = cssExtensions.has(ext);
  const language = isCss ? null : languageByExtension.get(ext);

  if (!isCss && !language) return false;

  const original = await fs.readFile(filePath, "utf8");
  let updated;

  if (isCss) {
    updated = stripCssComments(original);
  } else if (language === "html") {
    updated = stripHtmlComments(original);
  } else {
    updated = stripComments(original, { language });
  }

  if (updated === original) return false;

  await fs.writeFile(filePath, updated);
  return true;
}

async function main() {
  const files = await collectFiles(projectRoot);
  let changed = 0;

  for (const file of files) {
    try {
      const didChange = await processFile(file);
      if (didChange) {
        changed += 1;
        console.log(`Removed comments from ${path.relative(projectRoot, file)}`);
      }
    } catch (error) {
      console.error(`Failed to process ${file}: ${error.message}`);
    }
  }

  console.log(`Comment removal complete. Files updated: ${changed}`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
