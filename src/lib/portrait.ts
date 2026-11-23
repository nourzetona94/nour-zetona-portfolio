import { existsSync } from "node:fs";
import path from "node:path";

export const EDITORIAL_PORTRAIT_PATH = "/images/nour-zetona-hero-image.jpg";

/** Checks at render/build time whether the local editorial portrait exists in `public/`. */
export function hasEditorialPortrait(): boolean {
  return existsSync(
    path.join(process.cwd(), "public", "images", "nour-zetona-hero-image.jpg")
  );
}
