import { credits } from "./data/credits";

const byFile = new Map(credits.map((c) => [c.file, c.alt]));

/**
 * Descriptive alt text for gallery images that only carry a file name:
 * taken from the curated description stored beside each photograph's credit.
 */
export function altFor(file: string): string {
  return byFile.get(file) ?? "Photograph of a building, street or landscape";
}
