// Run with Bun. Like record-demos.mjs, use the main app's Playwright installation.
import { createRequire } from "node:module";
import { mkdir, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import sharp from "sharp";

const requireE2e = createRequire(
  resolve(process.env.ARBOUR_REPO ?? "../arbour", "apps/e2e/package.json"),
);
const { chromium } = requireE2e("@playwright/test");
const { outputs, success, logs } = await Bun.build({
  entrypoints: ["scripts/miniatures.ts"],
  target: "browser",
  format: "iife",
});
if (!success) throw new AggregateError(logs);
const out = "public/miniatures";
await mkdir(out, { recursive: true });
const browser = await chromium.launch({
  args: ["--enable-unsafe-swiftshader"],
});
try {
  const page = await browser.newPage();
  await page.addScriptTag({ content: await outputs[0].text() });
  const names = await page.evaluate(() => Object.keys(window.miniatures));
  for (const name of names) {
    const width = name === "planner" ? 1536 : name === "invitation" ? 900 : 300;
    const src = await page.evaluate(
      (item) => {
        const canvas = document.createElement("canvas");
        const scene = window.miniatures[item.name](canvas);
        scene.draw(item.width);
        const png = canvas.toDataURL();
        scene.dispose();
        return png.split(",")[1];
      },
      { name, width },
    );
    const file = out + "/" + name + ".webp";
    const info = await sharp(Buffer.from(src, "base64"))
      .webp({ quality: 93 })
      .toFile(file);
    await writeFile(
      file + ".json",
      JSON.stringify(
        {
          prompt: `Original Three.js render by bun scripts/render-miniatures.mjs from scripts/miniatures.ts and src/components/home/miniatures, subject ${name}.`,
          createdAt: new Date().toISOString(),
        },
        null,
        2,
      ) + "\n",
    );
    console.log(file, info.width, info.height, info.size);
  }
} finally {
  await browser.close();
}
