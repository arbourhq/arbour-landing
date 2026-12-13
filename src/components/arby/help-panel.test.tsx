import { expect, test } from "bun:test";
import { renderToStaticMarkup } from "react-dom/server";
import { ArbyHelp } from "./help-panel";

test("one launcher opens the initially hidden Arby Help dialog", () => {
  const html = renderToStaticMarkup(<ArbyHelp />);
  expect(html.match(/aria-label="Open Arby Help"/g)).toHaveLength(1);
  expect(html).toContain('aria-haspopup="dialog"');
  expect(html).toContain('aria-controls="arby-help"');
  expect(html).toContain('aria-expanded="false"');
  expect(html).toMatch(/<dialog[^>]*id="arby-help"[^>]*hidden/);
});

test("the launcher and chat header use the same static product icon", () => {
  const [launcher, dialog] = renderToStaticMarkup(<ArbyHelp />).split(
    "<dialog",
  );
  expect(launcher).toContain('src="/arby.webp"');
  expect(dialog).toContain('src="/arby.webp"');
  expect(launcher).not.toContain("arby-companion");
});
