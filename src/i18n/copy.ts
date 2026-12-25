import type { ContactLink, ProfileName } from "../config";
import type { ru } from "./ru";

/**
 * The shape of `ru` with its texts opened up: every language has the same
 * sections and the same number of steps, cases and packages, so a missing text
 * is a type error. Links and stage numbers stay limited to the known ones.
 */
type Widen<T> = T extends ContactLink
  ? ContactLink
  : T extends ProfileName
    ? ProfileName
    : T extends string
      ? string
      : T extends object
        ? { readonly [K in keyof T]: Widen<T[K]> }
        : T;

/** The copy of one language. The lists named here may differ in length. */
export type Copy = Omit<
  Widen<typeof ru>,
  "nameDisplay" | "about" | "notDoing"
> & {
  readonly nameDisplay: { readonly text: string; readonly ratio: number };
  readonly about: Omit<Widen<(typeof ru)["about"]>, "profiles"> & {
    readonly profiles: readonly (string | { readonly profile: ProfileName })[];
  };
  readonly notDoing: {
    readonly title: string;
    readonly items: readonly string[];
  };
};
