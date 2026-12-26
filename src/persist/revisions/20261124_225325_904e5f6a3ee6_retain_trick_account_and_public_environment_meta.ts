import type { Revision } from "../formats";

export const revision: Revision = {
  id: "904e5f6a3ee6",
  parent: "d4aaf18a9b3d",
  description: "Retain Trick account and public environment metadata",
  // Added metadata has restore defaults; older readers ignore it.
  up: value => value,
  down: value => value,
};
