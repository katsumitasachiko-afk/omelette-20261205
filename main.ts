import {
  chmodSync,
  mkdirSync,
  readFileSync,
  statSync,
  writeFileSync,
} from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { TextDecoder } from "node:util";

try {
  const sourceBytes = readFileSync(new URL("./entry.txt", import.meta.url));
  const source = new TextDecoder("utf-8", {
    fatal: true,
    ignoreBOM: true,
  }).decode(sourceBytes);
  const characterCount = [...source].length;

  if (
    !source.endsWith("\n") ||
    source.endsWith("\n\n") ||
    characterCount < 1 ||
    characterCount > 1000 ||
    source.trim().length === 0 ||
    /[\p{Cc}\p{Cf}\p{Zl}\p{Zp}]/u.test(source.replaceAll("\n", ""))
  ) {
    throw new Error(
      "entry.txt must be nonblank UTF-8 text of 1–1000 Unicode code points including exactly one final LF, with no control, formatting, or line-separator characters except LF.",
    );
  }

  const scriptDirectory = fileURLToPath(new URL("./", import.meta.url));
  const configuredDirectory = process.env.MAKEFUN_OUTPUT_DIR;
  let outputDirectory: string;

  if (configuredDirectory === undefined) {
    outputDirectory = fileURLToPath(new URL("./output/", import.meta.url));
    mkdirSync(outputDirectory, { recursive: true });
  } else {
    if (configuredDirectory.length === 0) {
      throw new Error(
        "MAKEFUN_OUTPUT_DIR is set but empty; supply an existing output directory.",
      );
    }

    outputDirectory = resolve(scriptDirectory, configuredDirectory);

    if (!statSync(outputDirectory).isDirectory()) {
      throw new Error("MAKEFUN_OUTPUT_DIR must name an existing directory.");
    }
  }

  const outputFile = join(outputDirectory, "entry.txt");
  writeFileSync(outputFile, sourceBytes);
  // Explicit permissions also cover restrictive umasks and existing artifacts.
  chmodSync(outputFile, 0o644);
  process.stdout.write(sourceBytes);
} catch (failure) {
  const detail = failure instanceof Error ? failure.message : String(failure);
  process.stderr.write(`Cannot produce the omelette recipe: ${detail}\n`);
  process.exitCode = 1;
}
