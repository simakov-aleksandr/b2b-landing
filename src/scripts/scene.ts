import { gsap } from "gsap";
import { MorphSVGPlugin } from "gsap/MorphSVGPlugin";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { hidden, stages } from "../assets/scene/vehicles.json";
import { MARKS, STRIP_INSET } from "./strip";

/**
 * The scene's motion: the stage change, the parallax and, on the strip, the
 * vehicle riding along it. Scene draws stage 1 on the server; this starts
 * from that frame and moves nothing in the page's layout.
 * Behaviour: ProtoParallaxPro (its boot, setStage, placeVehicle and tick),
 * moved from the prototype's own scroller to the window.
 *
 * - A stage becomes current when its heading crosses the middle of the
 *   viewport, and stops being current when it goes back below it.
 *   ScrollTrigger only detects this; nothing is scrubbed.
 * - The stage change is one timeline of --duration-stage: each vehicle part
 *   morphs into the part of the same name, the parts the new vehicle lacks
 *   fade out and the ones it gains fade in, the surfaces cross-fade, and the
 *   speed changes. A new change kills the one still running.
 * - The parallax runs on gsap.ticker, only while the scene is on screen and
 *   the tab is visible.
 * - On the strip the vehicle is at each stage's mark as its heading crosses
 *   the middle, at the strip's far end (1) as the story ends, and in
 *   proportion in between, never outside its stage's span. ProtoParallaxPro
 *   starts it at the strip's near end (0); here it starts at stage 1's mark,
 *   where Scene draws it, so the first frame is the server's. The far end is
 *   the prototype's: no drawn frame to keep there. A second ScrollTrigger
 *   follows the scroll for this, as the prototype's scroll listener did;
 *   it places the vehicle and plays nothing.
 * - Under prefers-reduced-motion: reduce the scene stands still: speed 0,
 *   instant stage changes, the vehicle parked at its stage's mark.
 *
 * gsap.matchMedia sets all of it up again when the window crosses 1024px or
 * the reduced motion setting changes, and reverts what the last setup did.
 */

gsap.registerPlugin(MorphSVGPlugin, ScrollTrigger);

type Stage = 1 | 2 | 3 | 4;

/** The vehicle parts, as in vehicles.json and Scene's `data-part`. */
const PARTS = ["rear", "front", "body", "driver", "sensor"] as const;
type Part = (typeof PARTS)[number];

/** The speed at each stage, in base speeds. */
const STAGE_SPEED: Record<Stage, number> = { 1: 1, 2: 1.5, 3: 2.5, 4: 4 };

/** The base speed: scene units a second on desktop, pixels on the strip. */
const BASE_DESKTOP = 70;
const BASE_MOBILE = 34;

/** How fast each parallax layer slides past, for the surface's 1. */
const LAYER_SPEED: Readonly<Record<string, number>> = {
  back: 0.3,
  surface: 1,
  front: 1.8,
};

/** The stretch of the strip each stage's vehicle keeps to. */
const SPAN: Record<Stage, readonly [number, number]> = {
  1: [MARKS[0], MARKS[1]],
  2: [MARKS[1], MARKS[2]],
  3: [MARKS[2], MARKS[3]],
  4: [MARKS[3], 1],
};

/** The longest frame the parallax steps over, in ms, so it never leaps. */
const MAX_FRAME = 50;

/**
 * How far the layers have slid. It outlives a setup, so the layers stay
 * where they are when the scene is set up again.
 */
let offset = 0;

/** --duration-stage from global.css, in seconds. */
function stageDuration(): number {
  const value = getComputedStyle(document.documentElement)
    .getPropertyValue("--duration-stage")
    .trim();
  const number = Number.parseFloat(value);
  return value.endsWith("ms") ? number / 1000 : number;
}

/**
 * How a part's opacity changes during a stage change. The driver fades out
 * late, once it has nearly shrunk to its point, and fades back in early; the
 * other parts take the whole change (ProtoParallaxPro).
 */
function fade(part: Part, visible: boolean, duration: number): gsap.TweenVars {
  if (part !== "driver") return {};
  return visible
    ? { duration: duration / 2 }
    : { duration: (duration * 3) / 4, delay: duration / 4 };
}

function isPart(name: string | undefined): name is Part {
  return PARTS.some((part) => part === name);
}

/**
 * Sets the scene in motion. `scene` is Scene's root; the stage headings are
 * the `[data-stage]` elements inside Story's `[data-stages]`.
 */
export function startScene(scene: HTMLElement): void {
  const story = document.querySelector<HTMLElement>("[data-stages]");
  const headings = story
    ? [...story.querySelectorAll<HTMLElement>("[data-stage]")]
    : [];
  const vehicle = scene.querySelector<SVGSVGElement>("[data-vehicle]");
  const parts = [...scene.querySelectorAll<SVGPathElement>("[data-part]")];
  const surfaces = [...scene.querySelectorAll<SVGGElement>("[data-surface]")];

  if (
    !story ||
    !vehicle ||
    headings.length !== 4 ||
    surfaces.length !== 4 ||
    !parts.every((path) => isPart(path.dataset["part"]))
  ) {
    return;
  }

  const duration = stageDuration();

  gsap.matchMedia().add(
    {
      desktop: "(width >= 1024px)",
      mobile: "(width < 1024px)",
      reduce: "(prefers-reduced-motion: reduce)",
    },
    (context) => {
      const desktop = context.conditions?.["desktop"] === true;
      const reduce = context.conditions?.["reduce"] === true;
      const base = desktop ? BASE_DESKTOP : BASE_MOBILE;
      const motion = { speed: 0 };

      /* The layers of the drawing on screen: the desktop one or the strip. */
      const layout = desktop ? "desktop" : "mobile";
      const tracks = [
        ...scene.querySelectorAll<SVGGElement>(
          `[data-layout="${layout}"] [data-track]`,
        ),
      ].map((el) => ({
        el,
        rate: LAYER_SPEED[el.dataset["track"] ?? ""] ?? 0,
        tile: Number(el.dataset["tile"]),
        scale: Number(el.dataset["scale"]),
      }));

      let stage: Stage | undefined;
      let change: gsap.core.Timeline | undefined;
      /** How far the vehicle can travel on the strip, end to end, in px. */
      let travel = 0;
      /** On the strip: follows the scroll through the story (set below). */
      let ride: ScrollTrigger | undefined;

      function changeStage(next: Stage, instant: boolean) {
        if (next === stage) return;
        stage = next;
        change?.kill();

        const key = `${next}` as const;
        const shape = stages[key];
        const gone: readonly string[] = hidden[key];
        const timeline = gsap.timeline({
          defaults: { duration, ease: "power2.inOut" },
        });
        for (const path of parts) {
          const part = path.dataset["part"] as Part;
          const visible = !gone.includes(part);
          timeline.to(path, { morphSVG: shape[part] }, 0);
          timeline.to(
            path,
            { opacity: visible ? 1 : 0, ...fade(part, visible, duration) },
            0,
          );
        }
        surfaces.forEach((surface, i) => {
          timeline.to(surface, { opacity: i === next - 1 ? 1 : 0 }, 0);
        });
        timeline.to(
          motion,
          { speed: reduce ? 0 : base * STAGE_SPEED[next] },
          0,
        );
        /* An instant change is the same timeline, jumped to its end. */
        if (instant) timeline.progress(1);
        change = timeline;

        if (!desktop) place();
      }

      /* Stage detection: one trigger per heading, at the viewport's middle. */
      const crossings: ScrollTrigger[] = [];

      /** The last stage whose heading is above the middle; 1 above them all. */
      function current(): Stage {
        const y = window.scrollY;
        const passed = crossings.filter((at) => y > at.start).length;
        return Math.max(1, passed) as Stage;
      }

      /*
       * Recounted from every heading rather than stepped by one: a jump to an
       * anchor can pass several headings at once. Run in the context, so a
       * new setup reverts what the change did.
       */
      function follow() {
        if (stage === undefined) return;
        context.add(() => changeStage(current(), reduce));
      }

      for (const heading of headings) {
        crossings.push(
          ScrollTrigger.create({
            trigger: heading,
            start: "top center",
            onEnter: follow,
            onLeaveBack: follow,
          }),
        );
      }

      /**
       * Where the vehicle is along the strip, from 0 to 1, at scroll `y`: at
       * each stage's mark as its heading crosses the middle, at the far end
       * when the scroll reaches `end`, in proportion in between. Keys that
       * come out of order are pushed 1px apart.
       */
      function along(y: number, end: number): number {
        const keys: [number, number][] = [];
        let last = Number.NEGATIVE_INFINITY;
        const add = (at: number, value: number) => {
          last = Math.max(at, last + 1);
          keys.push([last, value]);
        };
        crossings.forEach((at, i) => add(at.start, MARKS[i] ?? 1));
        add(end, 1);

        let previous: [number, number] | undefined;
        for (const [at, value] of keys) {
          if (y <= at) {
            if (!previous) return value;
            const [from, start] = previous;
            return start + ((value - start) * (y - from)) / (at - from);
          }
          previous = [at, value];
        }
        return 1;
      }

      /* Hoisted declarations lose the check on `vehicle` above. */
      const place = () => {
        if (stage === undefined || !ride) return;
        const [low, high] = SPAN[stage];
        const at = reduce
          ? low
          : gsap.utils.clamp(low, high, along(window.scrollY, ride.end));
        vehicle.style.setProperty(
          "translate",
          `${((at - MARKS[0]) * travel).toFixed(1)}px 0`,
        );
      };

      /*
       * The strip: the vehicle follows the scroll from the moment the story
       * comes into view until its end reaches the viewport's bottom. Created
       * after the crossings, which its keys read, so it refreshes after them.
       * Assigned after create(), which already calls onRefresh.
       */
      if (!desktop) {
        ride = ScrollTrigger.create({
          trigger: story,
          start: "top bottom",
          end: "bottom bottom",
          onUpdate: place,
          onRefresh: () => {
            travel = scene.clientWidth - 2 * STRIP_INSET;
            place();
          },
        });
      }

      changeStage(current(), true);

      /* The parallax. */
      let inView = false;
      let ticking = false;

      function tick(_time: number, delta: number) {
        offset += (motion.speed * Math.min(delta, MAX_FRAME)) / 1000;
        for (const { el, rate, tile, scale } of tracks) {
          const x = ((offset * rate) / scale) % tile;
          el.setAttribute("transform", `translate(${(-x).toFixed(2)} 0)`);
        }
      }

      function toggle() {
        const on = inView && !document.hidden;
        if (on === ticking) return;
        ticking = on;
        if (on) gsap.ticker.add(tick);
        else gsap.ticker.remove(tick);
      }

      /*
       * A box that only touches the viewport counts as intersecting, and the
       * story starts exactly at the first screen's bottom: the 1px margin
       * keeps the parallax still until a pixel of the scene shows.
       */
      const observer = reduce
        ? undefined
        : new IntersectionObserver(
            (entries) => {
              inView = entries.at(-1)?.isIntersecting ?? false;
              toggle();
            },
            { rootMargin: "-1px" },
          );
      observer?.observe(scene);
      if (!reduce) document.addEventListener("visibilitychange", toggle);

      return () => {
        observer?.disconnect();
        document.removeEventListener("visibilitychange", toggle);
        gsap.ticker.remove(tick);
        vehicle.style.removeProperty("translate");
      };
    },
  );
}
