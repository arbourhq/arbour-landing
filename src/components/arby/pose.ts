import type { ReactNode } from "react";

/** Fixed master artwork vendored from the platform kit. Never recolour. */
export interface ArbyPoseArtwork {
  name: "waving";
  render: (id: string) => ReactNode;
}
