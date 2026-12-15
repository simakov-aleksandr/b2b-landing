import { expect, test, type Page } from "@playwright/test";
import vehicles from "../src/assets/scene/vehicles.json" with { type: "json" };
import { ru } from "../src/i18n/ru";

/**
 * The scene beside the story. A stage is current when the scene shows its
 * vehicle (every part has the outline vehicles.json gives it at that stage,
 * the parts the stage lacks are hidden) and its surface (the only surface
 * shown). A stage becomes current when its heading crosses the middle of
 * the viewport.
 */
type Stage = 1 | 2 | 3 | 4;
const STAGES: readonly Stage[] = [1, 2, 3, 4];
const PARTS = vehicles.parts;

/** What the scene draws now, as the page renders it. */
interface SceneState {
  /** The bounding box of each part, in the vehicle's units. */
  boxes: Record<string, [number, number, number, number]>;
  /** The opacity of each part. */
  parts: Record<string, number>;
  /** The opacity of surfaces 1 to 4. */
  surfaces: number[];
}

async function readScene(page: Page): Promise<SceneState> {
  return page.evaluate(() => {
    const paths = [
      ...document.querySelectorAll<SVGPathElement>(
        "[data-vehicle] [data-part]",
      ),
    ];
    return {
      boxes: Object.fromEntries(
        paths.map((path) => {
          const { x, y, width, height } = path.getBBox();
          return [path.dataset["part"] ?? "", [x, y, width, height]];
        }),
      ),
      parts: Object.fromEntries(
        paths.map((path) => [
          path.dataset["part"] ?? "",
          Number(getComputedStyle(path).opacity),
        ]),
      ),
      surfaces: [...document.querySelectorAll("[data-surface]")].map(
        (surface) => Number(getComputedStyle(surface).opacity),
      ),
    };
  });
}

/** The bounding box of each part at `stage`, measured from vehicles.json. */
async function expectedBoxes(page: Page, stage: Stage) {
  const shapes: Record<string, string> = vehicles.stages[`${stage}`];
  return page.evaluate(
    ({ outlines, viewBox }) => {
      const ns = "http://www.w3.org/2000/svg";
      const svg = document.createElementNS(ns, "svg");
      svg.setAttribute("viewBox", viewBox);
      svg.style.position = "absolute";
      document.body.append(svg);
      const boxes = Object.fromEntries(
        Object.entries(outlines).map(([part, d]) => {
          const path = document.createElementNS(ns, "path");
          path.setAttribute("d", d);
          svg.append(path);
          const { x, y, width, height } = path.getBBox();
          return [part, [x, y, width, height]];
        }),
      );
      svg.remove();
      return boxes as Record<string, [number, number, number, number]>;
    },
    { outlines: shapes, viewBox: vehicles.viewBox },
  );
}

/** Checks, once the stage change has played, that `stage` is current. */
async function expectStage(page: Page, stage: Stage) {
  const hiddenParts: readonly string[] = vehicles.hidden[`${stage}`];
  const boxes = await expectedBoxes(page, stage);

  await expect
    .poll(
      async () => {
        const now = await readScene(page);
        return {
          surfaces: now.surfaces,
          parts: now.parts,
          boxes: Object.fromEntries(
            Object.entries(now.boxes).map(([part, box]) => [
              part,
              box.map(
                (value, i) => Math.abs(value - (boxes[part]?.[i] ?? NaN)) < 1,
              ),
            ]),
          ),
        };
      },
      { message: `stage ${stage} is current` },
    )
    .toEqual({
      surfaces: STAGES.map((s) => (s === stage ? 1 : 0)),
      parts: Object.fromEntries(
        PARTS.map((part) => [part, hiddenParts.includes(part) ? 0 : 1]),
      ),
      boxes: Object.fromEntries(
        PARTS.map((part) => [part, [true, true, true, true]]),
      ),
    });
}

/** How far above the viewport's middle a heading is scrolled to, in px. */
const ABOVE_MIDDLE = 20;

/** Scrolls, without smooth scrolling, so stage `stage`'s heading sits ABOVE_MIDDLE px above the middle. */
async function scrollToStage(page: Page, stage: Stage) {
  await page.evaluate(
    ({ n, above }) => {
      const heading = document.querySelector(`[data-stage="${n}"]`);
      if (!heading) throw new Error(`No heading for stage ${n}`);
      const top = heading.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({
        top: top - window.innerHeight / 2 + above,
        behavior: "instant",
      });
    },
    { n: stage, above: ABOVE_MIDDLE },
  );
}

/** The parallax layers' offsets in the drawing the window shows. */
async function layers(page: Page): Promise<string[]> {
  return page.evaluate(() =>
    [...document.querySelectorAll("[data-layout] [data-track]")]
      .filter((track) => track.closest("svg")?.checkVisibility())
      .map((track) => track.getAttribute("transform") ?? ""),
  );
}

test.describe("with motion", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("scrolling to each stage heading makes that stage current", async ({
    page,
  }) => {
    for (const stage of STAGES) {
      await scrollToStage(page, stage);
      await expectStage(page, stage);
    }
  });

  test("scrolling back up returns to the previous stage", async ({ page }) => {
    await scrollToStage(page, 4);
    await expectStage(page, 4);
    for (const stage of [3, 2, 1] as const) {
      await scrollToStage(page, stage);
      await expectStage(page, stage);
    }
  });
});

test.describe("with reduced motion", () => {
  test.use({ reducedMotion: "reduce" });

  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("a stage change is instant", async ({ page }) => {
    await scrollToStage(page, 1);
    await expectStage(page, 1);

    /*
     * Every frame from the scroll on: the surfaces and the vehicle's parts
     * only ever show 0 or 1, and each part has one outline before the
     * change and one after, with none in between.
     * The scroll is scrollToStage's, repeated here in the page: sampling has
     * to start in the same frame as the scroll, which a second evaluate
     * call cannot promise.
     */
    const frames = await page.evaluate(
      (above) =>
        new Promise<{ opacities: number[]; outlines: number[] }>((resolve) => {
          const surfaces = [...document.querySelectorAll("[data-surface]")];
          const parts = [
            ...document.querySelectorAll<SVGPathElement>(
              "[data-vehicle] [data-part]",
            ),
          ];
          const opacities = new Set<number>();
          const outlines = parts.map(() => new Set<string>());
          const heading = document.querySelector('[data-stage="2"]');
          if (!heading) throw new Error("No heading for stage 2");
          const top = heading.getBoundingClientRect().top + window.scrollY;
          window.scrollTo({
            top: top - window.innerHeight / 2 + above,
            behavior: "instant",
          });
          const start = performance.now();
          const sample = () => {
            for (const el of [...surfaces, ...parts]) {
              opacities.add(Number(getComputedStyle(el).opacity));
            }
            parts.forEach((part, i) => {
              const { x, y, width, height } = part.getBBox();
              outlines[i]?.add([x, y, width, height].map(Math.round).join());
            });
            if (performance.now() - start < 800) requestAnimationFrame(sample);
            else
              resolve({
                opacities: [...opacities],
                outlines: outlines.map((set) => set.size),
              });
          };
          sample();
        }),
      ABOVE_MIDDLE,
    );

    expect(frames.opacities.toSorted()).toEqual([0, 1]);
    for (const outlineCount of frames.outlines) {
      expect(outlineCount).toBeLessThanOrEqual(2);
    }
    await expectStage(page, 2);
  });

  test("the parallax does not move", async ({ page }) => {
    await scrollToStage(page, 2);
    await expectStage(page, 2);
    const before = await layers(page);
    expect(before.length).toBeGreaterThan(0);
    await page.waitForTimeout(1000);
    expect(await layers(page)).toEqual(before);
  });
});

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("all four stage texts are in the page", async ({ page }) => {
    await page.goto("/");
    const { manual, assistant, services, automation } = ru.story;
    const titles = [manual, assistant, services, automation].map(
      (stage) => stage.title,
    );
    for (const [i, title] of titles.entries()) {
      await expect(page.locator(`[data-stage="${i + 1}"]`)).toHaveText(title);
    }
    await expect(page.getByText(manual.text)).toBeAttached();
    await expect(page.getByText(automation.text)).toBeAttached();
  });

  test("the scene shows stage 1", async ({ page }) => {
    await page.goto("/");
    await scrollToStage(page, 3);
    await expectStage(page, 1);
    // The parallax layers are drawn, standing still at their first tile.
    expect((await layers(page)).length).toBeGreaterThan(0);
  });
});
